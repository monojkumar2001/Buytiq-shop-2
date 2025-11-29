import React, { useState } from 'react'
import Link from 'next/link'
import { MdStarRate } from 'react-icons/md'
import { FaMinus, FaPlus } from 'react-icons/fa6'
import { FaRegHeart } from 'react-icons/fa'
const Product = ({ index }) => {
    const [cart, setCart] = useState({})

    const addToCart = index => {
        setCart(prevCart => ({
            ...prevCart,
            [index]: (prevCart[index] || 0) + 1,
        }))
    }

    const decreaseQuantity = index => {
        setCart(prevCart => {
            if (prevCart[index] > 1) {
                return { ...prevCart, [index]: prevCart[index] - 1 }
            } else {
                const updatedCart = { ...prevCart }
                delete updatedCart[index]
                return updatedCart
            }
        })
    }
    return (
        <>
            <div className="dynamic-product">
                <div className="dynamic-image-item">
                    <div className="dynamic-discount">
                        <span>-40%</span>
                    </div>
                    <Link href={'/'}>
                        <div className="dynamic-img">
                            <img
                                src={`/assets/images/product/product-1.png`}
                                alt={`Product ${index + 1}`}
                            />
                        </div>
                    </Link>
                    <button className="dynamic-whitelist-btn">
                        <FaRegHeart />
                    </button>
                    <div className="dynamic-product-cart-item">
                        {cart[index] ? (
                            <div className="quantity-controls dynamic-product-carts">
                                <button onClick={() => decreaseQuantity(index)}>
                                    <FaMinus />
                                </button>
                                <span>{cart[index]}</span>
                                <button onClick={() => addToCart(index)}>
                                    <FaPlus />
                                </button>
                            </div>
                        ) : (
                            <button
                                className="add-to-cart dynamic-product-carts"
                                onClick={() => addToCart(index)}>
                                Add To Cart
                            </button>
                        )}
                    </div>
                </div>
                <div className="dynamic-product-content">
                    <Link href={'/'}>
                        <a className="dynamic-product-title">
                            HAVIT HV-G92 Gamepad
                        </a>
                    </Link>
                    <div className="dynamic-product-price">
                        <span> ৳ 120</span>
                        <span className="dynamic-product-dis-price">
                        ৳ 150
                        </span>
                    </div>
                    <div className="dynamic-review">
                        <div className="dynamic-star">
                            {[...Array(5)].map((_, i) => (
                                <span key={i}>
                                    <MdStarRate />
                                </span>
                            ))}
                        </div>
                        <p>(88)</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Product
