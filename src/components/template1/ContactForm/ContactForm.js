import { useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'

const ContactForm = ({ shop }) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL

    const shopId = shop.id
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    })

    const handleChange = e => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const isValidEmail = email => {
        const tempEmailRegex = /@(tempmail|mailinator|guerrillamail|dispostable|10minutemail|yopmail)\./i
        return (
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
            !tempEmailRegex.test(email)
        )
    }

    const isValidPhone = phone => {
        return /^\d{11}$/.test(phone) // শুধুমাত্র ১১ ডিজিটের নাম্বার গ্রহন করবে
    }

    const handleSubmit = async e => {
        e.preventDefault()

        // Validation
        if (!isValidEmail(formData.email)) {
            toast.error('Invalid or temporary email not allowed!', {
                duration: 4000,
                position: 'top-right',
            })
            return
        }

        if (!isValidPhone(formData.phone)) {
            toast.error('Phone number must be exactly 11 digits!', {
                duration: 4000,
                position: 'top-right',
            })
            return
        }

        try {
            const response = await axios.post(
                `${baseUri}/api/contactus`,
                {
                    ...formData,
                    shop_id: shopId,
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                },
            )

            if (response.status === 200) {
                toast.success('Message sent successfully!', {
                    duration: 4000,
                    position: 'top-right',
                })
                setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    subject: '',
                    message: '',
                })
            } else {
                toast.error(
                    response.data.message || 'Failed to send message.',
                    {
                        duration: 4000,
                        position: 'top-right',
                    },
                )
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'An error occurred.', {
                duration: 4000,
                position: 'top-right',
            })
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="row">
                <div className="col-md-6">
                    <div className="form-input-item">
                        <label htmlFor="name">
                            Name <span className="text-danger">*</span>
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            placeholder="Name*"
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="form-input-item">
                        <label htmlFor="email">
                            Email <span className="text-danger">*</span>
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            placeholder="Email*"
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="form-input-item">
                        <label htmlFor="phone">
                            Phone <span className="text-danger">*</span>
                        </label>
                        <input
                            type="text"
                            name="phone"
                            value={formData.phone}
                            placeholder="Phone*"
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="form-input-item">
                        <label htmlFor="subject">
                            Subject <span className="text-danger">*</span>
                        </label>
                        <input
                            type="text"
                            name="subject"
                            value={formData.subject}
                            placeholder="Subject*"
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>
                <div className="col-md-12">
                    <div className="form-input-item">
                        <label htmlFor="message">
                            Message <span className="text-danger">*</span>
                        </label>
                        <textarea
                            cols="30"
                            rows="4"
                            name="message"
                            value={formData.message}
                            placeholder="Write your message here..."
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>
                <div className="mt-3">
                    <button type="submit" className="custom-btn-alt">
                        Send
                    </button>
                </div>
            </div>
        </form>
    )
}

export default ContactForm
