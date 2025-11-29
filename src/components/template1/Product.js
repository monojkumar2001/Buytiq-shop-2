import React, { useState } from 'react'
import Link from 'next/link'
import { MdStarRate } from 'react-icons/md'
import { FaMinus, FaPlus } from 'react-icons/fa6'
import { FaRegHeart } from 'react-icons/fa'

const Product = ({ shop, index, product }) => {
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

    // Calculate the discount percentage
    const calculateDiscountPercentage = (oldPrice, currentPrice) => {
        if (oldPrice && currentPrice && oldPrice > 0) {
            return Math.round(((oldPrice - currentPrice) / oldPrice) * 100)
        }
        return 0
    }

    // Extract first image from product.images
    const productImage =
        product?.images && product.images.length > 0
            ? `${process.env.NEXT_PUBLIC_BACKEND_URL}/${product.images[0].image_path}`
            : '/assets/images/product/default-image.png' // Fallback image

    // Calculate the discount percentage
    const discountPercentage = calculateDiscountPercentage(
        product?.old_price,
        product?.current_price,
    )

    return (
        <div className="dynamic-product">
            <div className="dynamic-image-item">
                {/* Show Discount Percentage */}
                {discountPercentage > 0 && (
                    <div className="dynamic-discount">
                        <span>-{discountPercentage}%</span>
                    </div>
                )}
                <Link href={`/product/${product?.slug}`}>
                    <div className="dynamic-img">
                        <img src={productImage} alt={product?.name} />
                    </div>
                </Link>
            </div>
            <div className="dynamic-product-content">
                <p className="dynamic-product-category">
                    {product?.category && product?.category?.name
                        ? product?.category?.name
                        : ''}
                </p>
                <Link href={`/product/${product?.slug}`}>
                    <span className="dynamic-product-title">
                        {product?.name}
                    </span>
                </Link>
                <div className="dynamic-product-price">
                    <span>
                        {shop.country == 1 ? '৳' : '$'} {product?.current_price}
                    </span>
                    {product?.old_price ? (
                        <span className="dynamic-product-dis-price">
                            {shop.country == 1 ? '৳' : '$'} {product?.old_price}
                        </span>
                    ) : (
                        ''
                    )}
                </div>
                {/* <div className="dynamic-review">
                    <div className="dynamic-star">
                        {[...Array(5)].map((_, i) => (
                            <span key={i}>
                                <MdStarRate />
                            </span>
                        ))}
                    </div>
                    <p>(88)</p>
                </div> */}
            </div>
        </div>
    )
}

export default Product
