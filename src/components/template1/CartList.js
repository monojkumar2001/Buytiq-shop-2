import { useState, useEffect } from 'react'
import { FiTrash } from 'react-icons/fi'
import toast from 'react-hot-toast'
import Link from 'next/link'
import AdvancePaymentModel from './AdvancePaymentModel'
import Modal from 'react-bootstrap/Modal'
import { IoClose } from 'react-icons/io5'
import axios from 'axios'

const CartList = ({
    shop,
    getCartItems,
    applyCoupon,
    error,
    discount,
    couponCode,
    orderTotal,
    setCouponCode,
    totalAfterDiscount,
    setTotalAfterDiscount,
    couponApplied,
    deliveryCharge,
    setDeliveryCharge,
}) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const [couponItem, setCouponItem] = useState(false)
    const handleCouponItem = () => {
        setCouponItem(!couponItem)
    }
    const [cartItems, setCartItems] = useState([])
    const [ownerCouponExists, setOwnerCouponExists] = useState(false)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const openModal = () => setIsModalOpen(true)
    const closeModal = () => setIsModalOpen(false)
    const shopId = shop?.id

    useEffect(() => {
        async function checkCouponAvailability() {
            try {
                const res = await axios.get(
                    `${baseUri}/api/shops/${shopId}/coupon-check`,
                )
                setOwnerCouponExists(res.data.ownerCouponExists)
            } catch (err) {
                console.error('Error checking coupon:', err)
            }
        }
        checkCouponAvailability()
    }, [shopId])

    // Load Cart on Component Mount & Listen for Updates
    useEffect(() => {
        const loadCart = () => {
            const storedCart = JSON.parse(localStorage.getItem('cart')) || []
            setCartItems(storedCart)
            if (getCartItems) {
                getCartItems(storedCart) // Return the cart items to parent
            }
        }

        loadCart()
        window.addEventListener('cartUpdated', loadCart)
        window.addEventListener('storage', loadCart) // Cross-tab update

        return () => {
            window.removeEventListener('cartUpdated', loadCart)
            window.removeEventListener('storage', loadCart)
        }
    }, [getCartItems])

    // ✅ Update Only Selected Product Variant Quantity
    const updateQuantity = (key, amount) => {
        setCartItems(prev => {
            const updatedCart = prev.map(item =>
                item.key === key
                    ? { ...item, quantity: Math.max(1, item.quantity + amount) }
                    : item,
            )
            localStorage.setItem('cart', JSON.stringify(updatedCart))
            window.dispatchEvent(new Event('cartUpdated')) // Notify header & all pages
            // Show alert
            toast.success('Product Quantity updated.', {
                duration: 4000,
                position: 'top-right',
            })
            return updatedCart
        })
    }

    // ✅ Remove Only Selected Product Variant
    const removeItem = key => {
        const updatedCart = cartItems.filter(item => item.key !== key) // Use key instead of id
        localStorage.setItem('cart', JSON.stringify(updatedCart))
        window.dispatchEvent(new Event('cartUpdated')) // Notify header & all pages
        // Show alert
        toast.error('Product removed from cart.', {
            duration: 4000,
            position: 'top-right',
        })
        setCartItems(updatedCart)
    }

    // const handleImageError = e => {
    //     e.target.src = '/assets/dynamic-images/cart/product-1.jpg'
    // }

    // Calculate total price
    const totalPrice = cartItems.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0,
    )

    return (
        <>
            <div className="form-input-wrapper">
                <div className="form-input-header">
                    <h2>Your Order</h2>
                </div>
                <div className="form-input-body">
                    {cartItems.length > 0 ? (
                        <div className="cart-items">
                            {cartItems.map(item => (
                                <div key={item.key} className="cart-item">
                                    <div className="carts-image-item">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="cart-item-image"
                                            // onError={handleImageError}
                                            width={50}
                                        />
                                        <div className="cart-info">
                                            <p className="cart-item-name">
                                                {item.name.length > 15
                                                    ? item.name.substring(
                                                          0,
                                                          12,
                                                      ) + '...'
                                                    : item.name}
                                                ({item.size}, {item.color})
                                            </p>
                                            <p className="cart-item-price">
                                                {shop?.country == 1 ? '৳' : '$'}{' '}
                                                {item.price * item.quantity}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="cart-cout-wrapper">
                                        <div className="cart-quantity">
                                            <button
                                                onClick={() =>
                                                    updateQuantity(item.key, -1)
                                                }
                                                className="quantity-btn">
                                                −
                                            </button>
                                            <span className="quantity-value">
                                                {item.quantity}
                                            </span>
                                            <button
                                                onClick={() =>
                                                    updateQuantity(item.key, 1)
                                                }
                                                className="quantity-btn">
                                                +
                                            </button>
                                        </div>
                                        <button
                                            onClick={() => removeItem(item.key)}
                                            className="cart-remove">
                                            <FiTrash size={18} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="cart-empty">Your cart is empty</p>
                    )}

                    {/* Total Calculation
                    <div className="cart-summary">
                        <p>
                            <strong>Subtotal:</strong>{' '}
                            {shop.country === 1 ? '৳' : '$'}{' '}
                            {totalPrice.toFixed(2)}
                        </p>
                        <p>
                            <strong>Total:</strong>{' '}
                            {shop.country === 1 ? '৳' : '$'}{' '}
                            {totalPrice.toFixed(2)}
                        </p>
                    </div> */}
                    <div className="col-md-12 checkout-payment-list-tem">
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
                                <li>
                                    <span>VAT / TAX ({shop?.vat_tax}%)</span>
                                    <span>
                                        {shop?.country == 1 ? '৳' : '$'}{' '}
                                        {(
                                            totalPrice *
                                            (shop?.vat_tax / 100)
                                        ).toFixed(2)}
                                    </span>
                                </li>

                                {/* Delivery Charge */}
                                <li>
                                    <span>Delivery charge</span>
                                    <span>
                                        {shop?.country == 1 ? '৳' : '$'}{' '}
                                        {deliveryCharge}
                                    </span>
                                </li>

                                {/* Total Calculation (Subtotal + VAT + Delivery Charge) */}
                                <li>
                                    <span className="chart-total-text">
                                        Total
                                    </span>
                                    <span>
                                        {shop?.country == 1 ? '৳' : '$'}{' '}
                                        {/* {(
                                            totalPrice +
                                            totalPrice * (shop?.vat_tax / 100) +
                                            parseFloat(deliveryCharge)
                                        ).toFixed(2)} */}
                                        {orderTotal}
                                    </span>
                                </li>
                                {discount > 0 && (
                                    <>
                                        <li>
                                            <span>Discount</span>
                                            <span>
                                                {shop?.country == 1 ? '৳' : '$'}{' '}
                                                {parseFloat(discount).toFixed(
                                                    2,
                                                )}
                                            </span>
                                        </li>

                                        <li>
                                            <span>Total After Discount</span>
                                            <span>
                                                {shop?.country == 1 ? '৳' : '$'}{' '}
                                                {(
                                                    parseFloat(
                                                        totalAfterDiscount,
                                                    ) +
                                                    parseFloat(deliveryCharge)
                                                ).toFixed(2)}
                                            </span>
                                        </li>
                                    </>
                                )}
                            </ul>
                        </div>
                    </div>

                    {ownerCouponExists && (
                        <div className="coupon-select-wrapper">
                            <div className="coupon-code-item">
                                <span> Do have any coupon code?</span>
                            </div>
                            <div className={`coupon-code-content`}>
                                <div className="coupon-input-select pb-2">
                                    <input
                                        type="text"
                                        value={couponCode}
                                        onChange={e =>
                                            setCouponCode(e.target.value)
                                        }
                                        placeholder="Enter coupon code"
                                    />
                                    <button
                                        onClick={applyCoupon}
                                        disabled={couponApplied}
                                        type="button"
                                        className="custom-btn-alt">
                                        {couponApplied ? 'Applied' : 'Apply'}
                                    </button>
                                </div>
                                {error && (
                                    <p style={{ color: 'red' }}>{error}</p>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* <Modal show={isModalOpen} onHide={closeModal} size="lg">
                <AdvancePaymentModel
                    closeModal={closeModal}
                    onRequestClose={closeModal}
                />
            </Modal> */}
        </>
    )
}

export default CartList
