import React, { useState } from 'react'
import { IoIosCheckmarkCircle, IoMdClose } from 'react-icons/io'
import { MdOutlineContentCopy } from 'react-icons/md'
const AdvancePaymentModel = ({ closeModal, onRequestClose }) => {
    const [paymentMethod, setPaymentMethod] = useState(2)

    const handlePaymentMethodChange = index => {
        setPaymentMethod(index)
    }
    return (
        <>
            <div className="order-modal">
                <div className="modal-content">
                    <button className="order-close-btn" onClick={closeModal}>
                        <IoMdClose />
                    </button>
                    <div className="advance-payment-wrapper-model">
                        <form action="">
                            <div className="advance-payment-header">
                                <p>
                                    To Complete this order you have to pay ৳ 60
                                    in advance.
                                </p>
                            </div>
                            <div className="select-payment-option-header">
                                <div className="row">
                                    <div className="col-md-4 col-lg-3">
                                        <div
                                            className={`payment-methods-item ${
                                                paymentMethod === 2
                                                    ? 'active'
                                                    : ''
                                            }`}
                                            onClick={() =>
                                                handlePaymentMethodChange(2)
                                            }>
                                            <span className="payment-method-icon">
                                                <IoIosCheckmarkCircle />
                                            </span>
                                            <button
                                                type="button"
                                                className="payment-method-button">
                                                <div className="payment-imgs-btn">
                                                    <img
                                                        src="/assets/dynamic-images/bkash.png"
                                                        alt=""
                                                    />
                                                </div>
                                                <span>Bkash</span>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="col-md-4 col-lg-3">
                                        <div
                                            className={`payment-methods-item ${
                                                paymentMethod === 3
                                                    ? 'active'
                                                    : ''
                                            }`}
                                            onClick={() =>
                                                handlePaymentMethodChange(3)
                                            }>
                                            <span className="payment-method-icon">
                                                <IoIosCheckmarkCircle />
                                            </span>
                                            <button
                                                type="button"
                                                className="payment-method-button">
                                                <div className="payment-imgs-btn">
                                                    <img
                                                        src="/assets/dynamic-images/nagad.png"
                                                        alt=""
                                                    />
                                                </div>
                                                <span>Nagad</span>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="col-md-4 col-lg-3">
                                        <div
                                            className={`payment-methods-item ${
                                                paymentMethod === 4
                                                    ? 'active'
                                                    : ''
                                            }`}
                                            onClick={() =>
                                                handlePaymentMethodChange(4)
                                            }>
                                            <span className="payment-method-icon">
                                                <IoIosCheckmarkCircle />
                                            </span>
                                            <button
                                                type="button"
                                                className="payment-method-button">
                                                <div className="payment-imgs-btn">
                                                    <img
                                                        src="/assets/dynamic-images/rocket.png"
                                                        alt=""
                                                    />
                                                </div>
                                                <span>Nagad</span>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="col-md-4 col-lg-3">
                                        <div
                                            className={`payment-methods-item ${
                                                paymentMethod === 5
                                                    ? 'active'
                                                    : ''
                                            }`}
                                            onClick={() =>
                                                handlePaymentMethodChange(5)
                                            }>
                                            <span className="payment-method-icon">
                                                <IoIosCheckmarkCircle />
                                            </span>
                                            <button
                                                type="button"
                                                className="payment-method-button">
                                                <div className="payment-imgs-btn">
                                                    <img
                                                        src="/assets/dynamic-images/sslcommerz.png"
                                                        alt=""
                                                    />
                                                </div>
                                                <span>Pay with Online</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="select-payment-option-content">
                                <div
                                    className={`${
                                        paymentMethod === 2 ? 'active' : ''
                                    } select-payment-content-item`}>
                                    <div className="select-payment-number-item">
                                        <div className="payment-select-img">
                                            <img
                                                src="/assets/dynamic-images/bkash.png"
                                                alt=""
                                            />
                                        </div>
                                        <p className="select-payment-number">
                                            017XXXXXXXX
                                        </p>
                                        <span className="payment-copy-icon">
                                            <MdOutlineContentCopy />
                                        </span>
                                    </div>
                                    <p>
                                        Payment Instruction text Lorem ipsum
                                        dolor sit amet consectetur adipisicing
                                        elit. Nostrum, aspernatur.
                                    </p>
                                    <div className="payment-select-input">
                                        <p>Bkash Number:</p>
                                        <input
                                            type="text"
                                            placeholder="017XXXXXXXX*"
                                        />
                                    </div>
                                    <div className="payment-select-input">
                                        <p>Transaction ID:</p>
                                        <input
                                            type="text"
                                            placeholder="Transaction Id:*"
                                        />
                                    </div>
                                </div>
                                <div
                                    className={`${
                                        paymentMethod === 3 ? 'active' : ''
                                    } select-payment-content-item`}>
                                    <div className="select-payment-number-item">
                                        <div className="payment-select-img">
                                            <img
                                                src="/assets/dynamic-images/nagad.png"
                                                alt=""
                                            />
                                        </div>
                                        <p className="select-payment-number">
                                            017XXXXXXXX
                                        </p>
                                        <span className="payment-copy-icon">
                                            <MdOutlineContentCopy />
                                        </span>
                                    </div>
                                    <p>
                                        Payment Instruction text Lorem ipsum
                                        dolor sit amet consectetur adipisicing
                                        elit. Nostrum, aspernatur.
                                    </p>
                                    <div className="payment-select-input">
                                        <p>Nagad Number:</p>
                                        <input
                                            type="text"
                                            placeholder="017XXXXXXXX*"
                                        />
                                    </div>
                                    <div className="payment-select-input">
                                        <p>Transaction ID:</p>
                                        <input
                                            type="text"
                                            placeholder="Transaction Id:*"
                                        />
                                    </div>
                                </div>
                                <div
                                    className={`${
                                        paymentMethod === 4 ? 'active' : ''
                                    } select-payment-content-item`}>
                                    <div className="select-payment-number-item">
                                        <div className="payment-select-img">
                                            <img
                                                src="/assets/dynamic-images/rocket.png"
                                                alt=""
                                            />
                                        </div>
                                        <p className="select-payment-number">
                                            017XXXXXXXX
                                        </p>
                                        <span className="payment-copy-icon">
                                            <MdOutlineContentCopy />
                                        </span>
                                    </div>
                                    <p>
                                        Payment Instruction text Lorem ipsum
                                        dolor sit amet consectetur adipisicing
                                        elit. Nostrum, aspernatur.
                                    </p>
                                    <div className="payment-select-input">
                                        <p>Rocket Number:</p>
                                        <input
                                            type="text"
                                            placeholder="017XXXXXXXX*"
                                        />
                                    </div>
                                    <div className="payment-select-input">
                                        <p>Transaction ID:</p>
                                        <input
                                            type="text"
                                            placeholder="Transaction Id:*"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="flex  justify-content-end mt-4">
                                <button className="custom-btn-alt">
                                    Confirm Order
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}

export default AdvancePaymentModel
