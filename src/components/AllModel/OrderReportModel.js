import React, { useState } from 'react';
import LayoutModal from './LayoutModal';
import { IoIosStar } from 'react-icons/io';
import toast from 'react-hot-toast';

const OrderReportModel = ({ closeModal, isModalOpen, orderData }) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL;

    const [hoverRating, setHoverRating] = useState(0);

    // Handling the states for form
    const [orderId, setOrderId] = useState(orderData?.id || '');
    const [rating, setRating] = useState(5);
    const [message, setMessage] = useState('');
    const [email, setEmail] = useState(orderData?.email || '');
    const [phone, setPhone] = useState(orderData?.phone || '');
    const [messageError, setMessageError] = useState(''); // State for message validation error

    // Submit the form data to the backend
    const handleSubmit = async (event) => {
        event.preventDefault(); // Prevent the default form submission

        // Validate if message is provided
        if (!message.trim()) {
            setMessageError('Message is required!');
            return; // Stop the submission if message is empty
        } else {
            setMessageError(''); // Clear error if message is valid
        }

        const response = await fetch(`${baseUri}/api/report-order`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ orderId, email, phone, rating, message }),
        });

        const data = await response.json();

        if (response.status === 200) {
            // Success Toast Message
            toast.success('Your report has been successfully submitted! 🎉', {
                duration: 4000,
                position: 'top-right',

            });
        } else {
            // Handle validation errors
            let errorMessage = 'Oops! Something went wrong!';
            if (data.errors) {
                // Concatenate all validation errors into one string
                errorMessage = Object.values(data.errors)
                    .flat()
                    .join(' ');
            } else {
                errorMessage = data.message || errorMessage;
            }

            // Error Toast Message
            toast.error(errorMessage, {
                duration: 4000,
                position: 'top-right',

            });
        }

        closeModal(); // Close modal after submission
    };

    return (
        <LayoutModal isOpen={isModalOpen} onClose={closeModal}>
            <div className="model-content-wrapper">
                <form onSubmit={handleSubmit}>
                    <h1 className="model-item-title">Report This Customer</h1>
                    <p className="text-center">Please share your real experience with this customer</p>

                    {/* Message Input */}
                    <div className="form-input-item mt-3">
                        <label htmlFor="message">
                            Message <span className="text-danger">*</span>
                        </label>
                        <textarea
                            name="message"
                            id="message"
                            placeholder="Write your message here"
                            cols="30"
                            rows="4"
                            value={message} // Binding message state to textarea
                            onChange={(e) => setMessage(e.target.value)}
                        />
                        {messageError && <p className="text-danger">{messageError}</p>} {/* Display error message */}
                    </div>

                    {/* Rating Section */}
                    <div className="form-input-item">
                        <label htmlFor="rating">Your Review</label>
                        <div className="star-rating">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <IoIosStar
                                    key={star}
                                    className={star <= (hoverRating || rating) ? 'filled-star' : 'empty-star'}
                                    onClick={() => setRating(star)}
                                    onMouseEnter={() => setHoverRating(star)}
                                    onMouseLeave={() => setHoverRating(0)}
                                    style={{ cursor: 'pointer' }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Form Buttons */}
                    <div className="model-btn-items mt-3">
                        <button className="custom-btn-alt" type="submit">
                            Submit Report
                        </button>
                        <button
                            type="button"
                            className="close-button"
                            onClick={closeModal}>
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </LayoutModal>
    );
};

export default OrderReportModel;
