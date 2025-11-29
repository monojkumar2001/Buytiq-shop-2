import { useState, useMemo } from 'react'
import useSWR from 'swr'
import { FaStar, FaCheckCircle } from 'react-icons/fa'
import toast, { Toaster } from 'react-hot-toast'
import { IoIosStar } from 'react-icons/io'

const fetcher = url => fetch(url).then(res => res.json())

const LandingReviews = ({ product_id, baseUri, shop }) => {
    const { data, error } = useSWR(
        `${baseUri}/api/reviews/${product_id}`,
        fetcher,
    )
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [review, setReview] = useState('')
    const [rating, setRating] = useState(5)
    const [hoverRating, setHoverRating] = useState(0)

    const shop_id = shop?.id

    const getUserIP = async () => {
        try {
            const res = await fetch('https://api64.ipify.org?format=json')
            const data = await res.json()
            return data.ip
        } catch (error) {
            console.error('Could not fetch user IP:', error)
            return '127.0.0.1'
        }
    }

    const isValidEmail = email => {
        // Regex for a valid email with correct domain
        const emailPattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/
        return emailPattern.test(email)
    }

    // **Calculate Total Ratings & Average Rating**
    const { totalRatings, avgRating } = useMemo(() => {
        if (!data || !data.data.length) return { totalRatings: 0, avgRating: 0 }

        const ratings = data.data.map(review => review.rating)
        const total = ratings.length
        const avg = ratings.reduce((acc, rating) => acc + rating, 0) / total

        return { totalRatings: total, avgRating: avg.toFixed(1) }
    }, [data])

    const submitReview = async () => {
        if (!name.trim()) {
            toast.error('Please enter your name!', { position: 'top-right' })
            return
        }

        // **Check if Email is Valid**
        if (!email.trim() || !isValidEmail(email)) {
            toast.error('Please enter a valid email address!', {
                position: 'top-right',
            })
            return
        }

        // **Get User IP Address**
        const ip_address = await getUserIP()

        const response = await fetch(`${baseUri}/api/reviews/add`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                product_id,
                shop_id: shop_id,
                name,
                email,
                rating,
                review,
                ip_address,
            }),
        })

        const result = await response.json()

        if (!response.ok) {
            toast.error(result.message, { position: 'top-right' })
            return
        }

        toast.success('Your Review Submitted! Thank you.', {
            duration: 4000,
            position: 'top-right',
        })

        setTimeout(() => {
            window.location.reload()
        }, 1500)
    }

    if (error) return <p>Error loading reviews</p>
    if (!data) return <p>Loading...</p>

    return (
        <div className="review-container">
            {/* <Toaster /> */}
            <div className="review-header-content">
                <h3 className="review-header">Ratings & Reviews</h3>
                <div className="review-summary">
                    <h2>
                        {avgRating} <span>/5</span>
                    </h2>
                    <div className="stars">
                        {[...Array(5)].map((_, i) => (
                            <IoIosStar
                                key={i}
                                className={
                                    i < Math.round(avgRating)
                                        ? 'filled-star'
                                        : 'empty-star'
                                }
                            />
                        ))}
                    </div>
                    <p>{totalRatings} Ratings</p>
                </div>
            </div>

            {/* All Reviews */}
            {totalRatings > 0 ? (
                data.data.map((rev, index) => (
                    <div key={index} className="review">
                        <div className="review-header-name">
                            {/* <IoIosStar className="review-star" />{' '} */}
                            <img
                                src={`https://avatar.iran.liara.run/username?username=${rev.name}`}
                                alt=""
                                width={40}
                                className="pe-2"
                            />
                            <span>{rev.name}</span>
                            {/* <span className="verified">
                                <FaCheckCircle /> Verified Purchase
                            </span> */}
                        </div>
                        <p className="review-text">{rev.review}</p>
                        {/* Replies Section */}
                        {rev.replies && rev.replies.length > 0 && (
                            <div className="review-replies">
                                <h4>Reply</h4>
                                {rev.replies.map(reply => (
                                    <div key={reply.id} className="reply">
                                        <p> {reply.review}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))
            ) : (
                <p>No reviews yet.</p>
            )}
            {/* Add Review Form */}
            <div className="add-review">
                <h4>Add a Review</h4>
                <div className="row">
                    <div className="col-md-6">
                        <div className="form-input-item">
                            <label htmlFor="name">Your Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={e => setName(e.target.value)}
                                placeholder="Your Name"
                                required
                            />
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="form-input-item">
                            <label htmlFor="email">Your Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                placeholder="Your Email"
                                required
                            />
                        </div>
                    </div>
                </div>
                <div className="form-input-item">
                    <label htmlFor="email">Message</label>
                    <textarea
                        value={review}
                        cols="30"
                        rows="4"
                        onChange={e => setReview(e.target.value)}
                        placeholder="Write your review here..."
                    />
                </div>
                <div className="form-input-item">
                    <label htmlFor="email">Your Review</label>

                    <div className="star-rating">
                        {[1, 2, 3, 4, 5].map(star => (
                            <IoIosStar
                                key={star}
                                className={
                                    star <= (hoverRating || rating)
                                        ? 'filled-star'
                                        : 'empty-star'
                                }
                                onClick={() => setRating(star)}
                                onMouseEnter={() => setHoverRating(star)}
                                onMouseLeave={() => setHoverRating(0)}
                                style={{ cursor: 'pointer' }}
                            />
                        ))}
                    </div>
                </div>
                <button onClick={submitReview} className="custom-btn-alt">
                    Submit Review
                </button>
            </div>
        </div>
    )
}

export default LandingReviews
