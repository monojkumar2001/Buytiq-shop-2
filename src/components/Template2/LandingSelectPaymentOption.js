import React, { useEffect, useState } from 'react'
// The react-icons imports were removed to resolve compilation issues.
// import { IoIosCheckmarkCircle } from 'react-icons/io';
// import { MdOutlineContentCopy } from 'react-icons/md';
import axios from 'axios'
import toast from 'react-hot-toast' // toast is imported
import { RiCheckboxCircleFill } from 'react-icons/ri'
import { FaRegCopy } from 'react-icons/fa'

const LandingSelectPaymentOption = ({
    shop,
    baseUri,
    paymentInputs,
    setPaymentInputs,
    deliveryCharge, // Not currently used, but kept as a prop
    totalPrice, // Not currently used, but kept as a prop
    paymentMethod,
    setPaymentMethod,
    setArePaymentInputsValid, // New prop from CheckoutForm
    payAmount,
}) => {
    const [paymentGateways, setPaymentGateways] = useState([])

    // userId is extracted from shop?.user_id
    const userId = shop?.user_id

    // useEffect hook to load payment gateways
    useEffect(() => {
        if (!userId) {
            console.warn(
                'User ID is not available for fetching payment gateways.',
            )
            return
        }
        axios
            .get(`${baseUri}/api/users/${userId}/payment-gateways`)
            .then(res => {
                // Setting data from API response
                setPaymentGateways(res.data.data || [])
            })
            .catch(err => {
                console.error('Failed to load payment gateways:', err)
                toast.error('Failed to load payment gateways.') // Showing error toast
            })
    }, [userId, baseUri]) // userId and baseUri added as dependencies

    // Handler for changing payment method
    const handlePaymentMethodChange = id => {
        setPaymentMethod(id)
    }

    // Handler for changing payment input field values
    const handleInputChange = (gatewayId, field, value) => {
        setPaymentInputs(prev => ({
            ...prev,
            [gatewayId]: {
                ...prev[gatewayId],
                [field]: value,
            },
        }))
    }

    // Handler for copying to clipboard
    const handleCopyToClipboard = text => {
        navigator.clipboard
            .writeText(text)
            .then(() => {
                toast.success('Copied to clipboard!') // Using toast.success() instead of alert()
            })
            .catch(() => {
                toast.error('Failed to copy!') // Using toast.error() instead of alert()
            })
    }

    // Returns image path based on gateway ID
    const getGatewayImage = id => {
        switch (id) {
            case '1':
                return '/assets/dynamic-images/bkash.png'
            case '2':
                return '/assets/dynamic-images/nagad.png'
            case '3':
                return '/assets/dynamic-images/rocket.png'
            default:
                return '/assets/dynamic-images/default.png' // Default image
        }
    }

    // Payment input validation logic
    // This logic runs when paymentInputs, paymentMethod, and paymentGateways change
    useEffect(() => {
        let isValid = true

        // If Cash on Delivery is selected, no other input validation is needed
        if (paymentMethod === 'cod' || !paymentMethod) {
            isValid = true
        } else {
            // Checking input fields for the selected gateway
            const selectedGatewayId = paymentMethod
            const currentPaymentInput = paymentInputs[selectedGatewayId]

            // If there are no inputs for the selected gateway or transaction ID/payment number is empty
            if (
                !currentPaymentInput ||
                !currentPaymentInput.payment_number ||
                currentPaymentInput.payment_number.trim() === '' ||
                !currentPaymentInput.payment_transaction_id ||
                currentPaymentInput.payment_transaction_id.trim() === ''
            ) {
                isValid = false
            }
        }
        // Informing CheckoutForm about the validation state
        setArePaymentInputsValid(isValid)
    }, [paymentInputs, paymentMethod, setArePaymentInputsValid]) // All necessary values added to dependency array

    return (
        <div className="select-payment-option-wrapper">
            <h3>Select Payment Option</h3>

            <div className="select-payment-option-header">
                <div className="row">
                    {/* Cash on Delivery Option */}
                    {/* <div className="col-md-4 col-lg-3">
                        <div
                            className={`payment-methods-item ${paymentMethod === 'cod' ? 'active' : ''}`}
                            onClick={() => handlePaymentMethodChange('cod')}
                        >
                            <span className="payment-method-icon">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="24" height="24" fill="currentColor">
                                    <path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zm0-352c-13.8 0-25 11.2-25 25v128c0 13.8 11.2 25 25 25s25-11.2 25-25V185c0-13.8-11.2-25-25-25zm-25 250a25 25 0 1 1 50 0 25 25 0 1 1 -50 0z" />
                                </svg>
                            </span>
                            <button type="button" className="payment-method-button">
                                <div className="payment-imgs-btn">
                                    <img src="/assets/dynamic-images/cash.png" alt="Cash On Delivery" />
                                </div>
                                <span>Cash On Delivery</span>
                            </button>
                        </div>
                    </div> */}

                    {/* Dynamic Payment Gateway Options */}
                    {paymentGateways.map(gateway => (
                        <div
                            key={gateway.getwaya_id}
                            className="col-md-4 col-lg-3">
                            <div
                                className={`payment-methods-item ${
                                    paymentMethod === gateway.getwaya_id
                                        ? 'active'
                                        : ''
                                }`}
                                onClick={() =>
                                    handlePaymentMethodChange(
                                        gateway.getwaya_id,
                                    )
                                }>
                                <span className="payment-method-icon">
                                    {/* Inline SVG instead of IoIosCheckmarkCircle */}
                                    <RiCheckboxCircleFill />
                                </span>
                                <button
                                    type="button"
                                    className="payment-method-button">
                                    <div className="payment-imgs-btn">
                                        <img
                                            src={getGatewayImage(
                                                gateway.getwaya_id,
                                            )}
                                            alt={gateway.name}
                                        />
                                    </div>
                                    <span>{gateway.name}</span>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Payment Input Section */}
            <div className="select-payment-option-content">
                {/* Only show input fields for the selected payment gateway */}
                {paymentMethod &&
                    paymentMethod !== 'cod' &&
                    paymentGateways.map(
                        gateway =>
                            paymentMethod === gateway.getwaya_id && (
                                <div
                                    key={gateway.getwaya_id}
                                    className={`select-payment-content-item active`} // Always active when shown
                                >
                                    <h2>
                                        {' '}
                                        Please Pay:{' '}
                                        {shop?.country == 1 ? '৳' : '$'}{' '}
                                        {payAmount.toFixed(2)}
                                    </h2>

                                    <div className="select-payment-number-item">
                                        <div className="payment-select-img">
                                            <img
                                                src={getGatewayImage(
                                                    gateway.getwaya_id,
                                                )}
                                                alt={gateway.name}
                                            />
                                        </div>
                                        <p className="select-payment-number">
                                            {gateway.account_number}
                                        </p>
                                        <span
                                            className="payment-copy-icon"
                                            onClick={() =>
                                                handleCopyToClipboard(
                                                    gateway.account_number,
                                                )
                                            }
                                            title="Copy number">
                                            {/* Inline SVG instead of MdOutlineContentCopy */}
                                            <FaRegCopy />
                                        </span>
                                    </div>

                                    <div className="payment-instruction p-3">
                                        <h4>Payment Instructions</h4>
                                        <p>
                                            Send payment to the number above via{' '}
                                            <strong>
                                                {gateway.name.toUpperCase()} -{' '}
                                                {gateway.type == 'payment'
                                                    ? 'PAYMENT'
                                                    : gateway.type ==
                                                      'send_money'
                                                    ? 'SEND MONEY'
                                                    : ''}
                                            </strong>
                                            , then enter your transaction ID
                                            below.
                                        </p>
                                        <p>
                                            <strong>Note:</strong>{' '}
                                            {gateway.getwaya_instruction ||
                                                'Please follow the payment instructions provided by the gateway.'}
                                        </p>
                                    </div>

                                    <div className="row">
                                        <div
                                            className={`col-md-${
                                                gateway.qr_code_image
                                                    ? '6'
                                                    : '12'
                                            }`}>
                                            <div className="payment-select-input">
                                                <p>{gateway.name} Number:</p>
                                                <input
                                                    type="number"
                                                    name="payment_number"
                                                    placeholder="+88 01XXXXXXXXX"
                                                    value={
                                                        paymentInputs[
                                                            gateway.getwaya_id
                                                        ]?.payment_number || ''
                                                    }
                                                    onChange={e =>
                                                        handleInputChange(
                                                            gateway.getwaya_id,
                                                            'payment_number',
                                                            e.target.value,
                                                        )
                                                    }
                                                    required // This field is required
                                                />
                                            </div>

                                            <div className="payment-select-input">
                                                <p>Transaction ID:</p>
                                                <input
                                                    type="text"
                                                    name="payment_transaction_id"
                                                    placeholder="Transaction ID*"
                                                    value={
                                                        paymentInputs[
                                                            gateway.getwaya_id
                                                        ]
                                                            ?.payment_transaction_id ||
                                                        ''
                                                    }
                                                    onChange={e =>
                                                        handleInputChange(
                                                            gateway.getwaya_id,
                                                            'payment_transaction_id',
                                                            e.target.value,
                                                        )
                                                    }
                                                    required // This field is required
                                                />
                                            </div>
                                        </div>
                                        {gateway.qr_code_image ? (
                                            <div className="col-md-6">
                                                <img
                                                    src={`${baseUri}${gateway?.qr_code_image}`}
                                                    width="150px"
                                                    alt="Qr Not Found"
                                                />
                                            </div>
                                        ) : (
                                            ''
                                        )}
                                    </div>
                                </div>
                            ),
                    )}
            </div>
        </div>
    )
}

export default LandingSelectPaymentOption
