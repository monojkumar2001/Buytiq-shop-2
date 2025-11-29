import { useState, useEffect, use } from 'react' // 'use' সরিয়ে দেওয়া হয়েছে
import Select from 'react-select'
import axios from 'axios'
import toast from 'react-hot-toast'
import SelectDeliveryOption from './SelectDeliveryOption'
import SelectPaymentOption from './SelectPaymentOption'

function CheckoutForm({
    shop,
    baseUri,
    handleSubmit,
    cartItems,
    division,
    setDivision,
    district,
    setDistrict,
    upazila,
    setUpazila,
    promoCode,
    setPromoCode,
    loading,
    deliveryCharge,
    setDeliveryCharge,
    paymentMethod,
    setPaymentMethod,
    paymentInputs,
    setPaymentInputs,
    arePaymentInputsValid,
    setArePaymentInputsValid,
    payAmount,
    setPayAmount,
    totalAfterDiscount,
    setTotalAfterDiscount,
}) {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [address, setAddress] = useState('')
    const [divisions, setDivisions] = useState([])
    const [districts, setDistricts] = useState([])
    const [upazilas, setUpazilas] = useState([])
    const [addressError, setAddressError] = useState('')
    // const [paymentInputs, setPaymentInputs] = useState({});
    // const [arePaymentInputsValid, setArePaymentInputsValid] = useState(false);
    // const [payAmount, setPayAmount] = useState(0);
    // const [paymentMethod, setPaymentMethod] = useState(null);

    console.log('CheckoutForm rendered with shop:', paymentMethod)
    // Parse specific delivery charges from shop data
    const specificDeliveryCharges = shop?.specific_delivery_charges
        ? JSON.parse(shop?.specific_delivery_charges)
        : []

    const totalPrice = cartItems.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0,
    )

    useEffect(() => {
        const price = totalAfterDiscount || totalPrice // discount হলে totalAfterDiscount use হবে
        const delivery = parseFloat(deliveryCharge) || 0
        const vat = shop?.vat_tax ? (price * shop.vat_tax) / 100 : 0
        const fullAmount = price + delivery + vat

        if (shop?.advance_type == 1) {
            setPayAmount(delivery)
        } else if (shop?.advance_type == 2) {
            setPayAmount(fullAmount)
        } else if (shop?.advance_type == 3) {
            const percent = shop?.advance_parcent || 0
            setPayAmount(fullAmount * (percent / 100))
        } else {
            setPayAmount(0)
        }
    }, [
        totalAfterDiscount, // discount এর পরে amount handle করবে
        totalPrice,
        deliveryCharge,
        shop?.advance_type,
        shop?.vat_tax,
        shop?.advance_parcent,
    ])

    // Initial delivery charge setup based on shop settings and total price
    useEffect(() => {
        if (
            shop?.delivery_option == 0 &&
            shop?.free_delivery_amount <= totalPrice
        ) {
            setDeliveryCharge(0)
        } else if (shop?.delivery_option == 2) {
            setDeliveryCharge(0)
        }
        // If delivery_option is 1, initial delivery charge will be set in handleDistrictChange or fetchUpazilas
    }, [
        setDeliveryCharge,
        shop?.delivery_option,
        shop?.free_delivery_amount,
        totalPrice,
    ])

    // Fetch divisions from API on mount
    useEffect(() => {
        axios
            .get(`${baseUri}/api/divisions/${shop?.country}`)
            .then(response => {
                if (response.data.success) {
                    setDivisions(
                        response.data.data.map(item => ({
                            value: item.id,
                            label: item.name,
                        })),
                    ) // Format for react-select
                } else {
                    toast.error('Error fetching divisions.', {
                        duration: 4000,
                        position: 'top-right',
                    })
                }
            })
            .catch(error =>
                toast.error('Failed to fetch divisions.', {
                    duration: 4000,
                    position: 'top-right',
                }),
            )
    }, [baseUri, shop?.country])

    // Fetch districts when a division is selected
    useEffect(() => {
        if (division) {
            axios
                .get(`${baseUri}/api/districts?division=${division.value}`)
                .then(response =>
                    setDistricts(
                        response.data.map(item => ({
                            value: item.id,
                            label: item.name,
                        })),
                    ),
                ) // Format for react-select
                .catch(() =>
                    toast.error('Error fetching districts.', {
                        duration: 4000,
                        position: 'top-right',
                    }),
                )
        } else {
            setDistricts([])
            setDistrict(null)
            setUpazila(null)
            // Optionally reset delivery charge if no division is selected
            if (shop?.delivery_option == 1) {
                setDeliveryCharge(shop?.default_delivery_charge || 0)
            }
        }
    }, [
        division,
        baseUri,
        setDistrict,
        setUpazila,
        setDeliveryCharge,
        shop?.delivery_option,
        shop?.default_delivery_charge,
    ])

    // Fetch upazilas when a district is selected and set delivery charge based on district
    const fetchUpazilas = districtId => {
        axios
            .get(`${baseUri}/api/upazilas?district=${districtId}`)
            .then(response =>
                setUpazilas(
                    response.data.map(item => ({
                        value: item.id,
                        label: item.name,
                    })),
                ),
            ) // Format for react-select
            .catch(() =>
                toast.error('Error fetching upazilas.', {
                    duration: 4000,
                    position: 'top-right',
                }),
            )

        // Set delivery charge based on the district if delivery_option is 1
        if (shop?.delivery_option == 1) {
            const districtCharge = specificDeliveryCharges.find(
                charge => String(charge.area) === String(districtId),
            )
            setDeliveryCharge(
                districtCharge
                    ? districtCharge.charge
                    : shop?.default_delivery_charge,
            )
        }
    }

    // Handle district selection
    const handleDistrictChange = selectedOption => {
        setDistrict(selectedOption)
        if (selectedOption) {
            fetchUpazilas(selectedOption.value)
            setUpazila(null) // Reset upazila when district changes
        } else {
            setUpazilas([])
            setUpazila(null)
            if (shop?.delivery_option == 1) {
                setDeliveryCharge(shop?.default_delivery_charge || 0)
            }
        }
    }

    function isValidBangladeshPhone(phone) {
        const cleaned = phone.replace(/\s+/g, '')
        const regex = /^(\+88)?01[0-9]{9}$/
        return regex.test(cleaned)
    }

    // Handle form submission
    const onSubmit = async e => {
        e.preventDefault()

        // Required Fields
        if (!name || !phone || !address || !division || !district || !upazila) {
            toast.error('All fields are required.', {
                duration: 4000,
                position: 'top-right',
            })
            return
        }

        // Phone validation
        if (!isValidBangladeshPhone(phone)) {
            toast.error('Please enter a valid Bangladeshi phone number.', {
                duration: 4000,
                position: 'top-right',
            })
            return
        }

        // Address length check
        if (address.trim().length < 10) {
            toast.error('Address must be at least 10 characters long.', {
                duration: 4000,
                position: 'top-right',
            })
            return
        }

        // Check cart items
        if (cartItems.length === 0) {
            toast.error('Your cart is empty!', {
                duration: 4000,
                position: 'top-right',
            })
            return
        }

        // Payment validation for advance type
        if (shop?.advance_type != 0) {
            // If advance payment is required
            if (!paymentMethod) {
                toast.error('Please select a payment method.', {
                    duration: 4000,
                    position: 'top-right',
                })
                return
            }
            // If a payment method other than cash_on_delivery is selected, validate payment inputs
            if (paymentMethod) {
                if (!arePaymentInputsValid) {
                    toast.error('Please fill all required payment fields.', {
                        duration: 4000,
                        position: 'top-right',
                    })
                    return
                }
            }
        }
        if (paymentInputs[paymentMethod]?.payment_number) {
            const paymentNumber = paymentInputs[paymentMethod].payment_number
            if (isNaN(paymentNumber)) {
                toast.error('Payment number must be a number.', {
                    duration: 4000,
                    position: 'top-right',
                })
                return
            }
            if (!isValidBangladeshPhone(paymentNumber)) {
                toast.error(
                    'Payment number must be a valid Bangladeshi phone number.',
                    {
                        duration: 4000,
                        position: 'top-right',
                    },
                )
                return
            }
        }

        // Prepare order data
        const orderData = {
            name,
            email,
            phone,
            address,
            division: division?.label || '',
            district: district?.label || '',
            upazila: upazila?.label || '',
            promo_code: promoCode || null,
            total_price: cartItems.reduce(
                (acc, item) => acc + item.price * item.quantity,
                0,
            ),
            delivery_charge: deliveryCharge,

            // payment_number: paymentInputs?.payment_number || null,
            // payment_transation_id: paymentInputs?.payment_transation_id || null,
            // pay_amount: payAmount,

            // payment_method: paymentMethod == 1 ? 'BKash' : paymentMethod == 2 ? 'Nagad' : paymentMethod == 3 ? 'Rocket' : 'Cash on Delivery',
            // // payment_details: paymentMethod && paymentMethod !== 'cash_on_delivery' ? paymentInputs : {}, // Add payment_details
            cart_items: cartItems.map(item => ({
                product_id: item.product_id || item.id,
                product_name: item.name,
                quantity: item.quantity,
                price: item.price,
                size: item.size || null,
                color: item.color || null,
            })),
        }

        handleSubmit(orderData)
    }

    return (
        <form onSubmit={onSubmit}>
            <div className="form-input-wrapper">
                <div className="form-input-header">
                    <h2>Place Order</h2>
                </div>
                <div className="form-input-body">
                    <div className="row">
                        <div className="col-md-6 col-lg-4">
                            <div className="form-input-item">
                                <label htmlFor="name">
                                    Full Name{' '}
                                    <span className="text-danger">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    placeholder="Enter Full Name*"
                                    value={name}
                                    onChange={e => setName(e.target.value)}
                                    required
                                />
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-4">
                            <div className="form-input-item">
                                <label htmlFor="phone">
                                    Phone Number{' '}
                                    <span className="text-danger">*</span>
                                </label>
                                <input
                                    type="tel"
                                    id="phone"
                                    placeholder="+8801XXXXXXXXX"
                                    value={phone}
                                    onChange={e => setPhone(e.target.value)}
                                    required
                                />
                                {phone &&
                                    !isValidBangladeshPhone(phone) && ( // Show error only if phone has some input and is invalid
                                        <p className="phone-number-text">
                                            Please enter a valid Bangladeshi
                                            phone number.
                                        </p>
                                    )}
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-4">
                            <div className="form-input-item">
                                <label htmlFor="email">Email (optional)</label>
                                <input
                                    type="email"
                                    id="email"
                                    placeholder="Enter email"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Division Dropdown */}
                        <div className="col-md-6 col-lg-4">
                            <div className="form-input-item">
                                <label>
                                    Division{' '}
                                    <span className="text-danger">*</span>
                                </label>
                                <Select
                                    classNamePrefix="custom-select"
                                    aria-label="Select Division"
                                    options={divisions}
                                    value={division}
                                    onChange={selectedOption =>
                                        setDivision(selectedOption)
                                    }
                                    placeholder="Select Division"
                                    isClearable={true}
                                />
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-4">
                            <div className="form-input-item">
                                <label>
                                    City <span className="text-danger">*</span>
                                </label>
                                <Select
                                    classNamePrefix="custom-select"
                                    aria-label="Select District"
                                    options={districts}
                                    value={district}
                                    onChange={handleDistrictChange}
                                    placeholder="Select City"
                                    isClearable={true}
                                    isDisabled={!division} // Disable if no division is selected
                                />
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-4">
                            <div className="form-input-item">
                                <label>
                                    Area <span className="text-danger">*</span>
                                </label>
                                <Select
                                    classNamePrefix="custom-select"
                                    aria-label="Select Upazila"
                                    options={upazilas}
                                    value={upazila}
                                    onChange={selectedOption =>
                                        setUpazila(selectedOption)
                                    }
                                    placeholder="Select Area"
                                    isClearable={true}
                                    isDisabled={!district} // Disable if no district is selected
                                />
                            </div>
                        </div>
                        {/* Address */}
                        <div className="col-md-12">
                            <div className="form-input-item">
                                <label htmlFor="address">
                                    Full Address (Area, Road No, House){' '}
                                    <span className="text-danger">*</span>
                                </label>
                                <textarea
                                    name="address"
                                    id="address"
                                    placeholder="Address must be at least 10 characters long"
                                    cols="30"
                                    rows="2"
                                    value={address}
                                    onChange={e => {
                                        setAddress(e.target.value)
                                        if (e.target.value.trim().length < 10) {
                                            setAddressError(
                                                'Address must be at least 10 characters long',
                                            )
                                        } else {
                                            setAddressError('')
                                        }
                                    }}
                                    required></textarea>
                                {addressError && (
                                    <p className="phone-number-text">
                                        {addressError}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="col-md-12 checkout-payment-mobile">
                            <div className="checkout-payment mt-3">
                                <ul>
                                    {/* Subtotal */}
                                    <li>
                                        <span>Sub Total</span>
                                        <span>
                                            {shop?.country == 1 ? '৳' : '$'}{' '}
                                            {totalPrice.toFixed(2)}
                                        </span>
                                    </li>

                                    {/* VAT Calculation */}
                                    {shop?.vat_tax > 0 && ( // Only show VAT if it's greater than 0
                                        <li>
                                            <span>
                                                VAT / TAX ({shop?.vat_tax}%)
                                            </span>
                                            <span>
                                                {shop?.country == 1 ? '৳' : '$'}{' '}
                                                {(
                                                    totalPrice *
                                                    (shop?.vat_tax / 100)
                                                ).toFixed(2)}
                                            </span>
                                        </li>
                                    )}

                                    {/* Delivery Charge */}
                                    <li>
                                        <span>Delivery charge</span>
                                        <span>
                                            {shop?.country == 1 ? '৳' : '$'}{' '}
                                            {parseFloat(deliveryCharge).toFixed(
                                                2,
                                            )}
                                        </span>
                                    </li>

                                    {/* Total Calculation (Subtotal + VAT + Delivery Charge) */}
                                    <li>
                                        <span>Total</span>
                                        <span>
                                            {shop?.country == 1 ? '৳' : '$'}{' '}
                                            {(
                                                totalPrice +
                                                totalPrice *
                                                    (shop?.vat_tax / 100) +
                                                parseFloat(deliveryCharge)
                                            ).toFixed(2)}
                                        </span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {shop?.delivery_option == 0 && (
                            <SelectDeliveryOption
                                setDeliveryCharge={setDeliveryCharge}
                                shop={shop}
                            />
                        )}

                        {shop?.advance_type != 0 && ( // Render payment options only if advance_type is not 0
                            <SelectPaymentOption
                                paymentInputs={paymentInputs}
                                setPaymentInputs={setPaymentInputs}
                                paymentMethod={paymentMethod}
                                setPaymentMethod={setPaymentMethod}
                                setArePaymentInputsValid={
                                    setArePaymentInputsValid
                                } // Pass the validation state setter
                                deliveryCharge={deliveryCharge}
                                shop={shop}
                                totalPrice={totalPrice}
                                baseUri={baseUri}
                                payAmount={payAmount}
                            />
                        )}

                        {/* Submit Button */}
                        <div className="col-md-12">
                            <button
                                type="submit"
                                className="custom-btn-alt w-100"
                                disabled={loading}>
                                {loading ? 'Placing Order...' : `Confirm Order`}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    )
}

export default CheckoutForm
