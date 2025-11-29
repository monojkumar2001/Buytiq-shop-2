import React, { useState } from 'react'
import SwiperCore, { FreeMode, Thumbs } from 'swiper'
// import 'swiper/css/free-mode'
// import 'swiper/css/thumbs'
import {
    MdOutlineKeyboardArrowRight,
    MdOutlineZoomOutMap,
} from 'react-icons/md'
import { MdOutlineKeyboardArrowLeft } from 'react-icons/md'
import { MdOutlineClose } from 'react-icons/md'

import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { IoStarSharp } from 'react-icons/io5'
import { IoSearchOutline } from 'react-icons/io5'
import LayoutModal from '../AllModel/LayoutModal'
import { FaMinus, FaPlus } from 'react-icons/fa'
const ProductDetails = () => {
    const [thumbsSwiper, setThumbsSwiper] = useState(null)
    const [selectedSize, setSelectedSize] = useState('M')
    const [selectedColor, setSelectedColor] = useState('White')
    const [cart, setCart] = useState({})
    const [modalOpen, setModalOpen] = useState(false)
    const [currentImageIndex, setCurrentImageIndex] = useState(0)
    const product = {
        id: 1,
        name: 'Havic HV G-92 Gamepad',
        price: 192.0,
        discountPrice: 150.0,
        reviews: 150,
        stock: 'In Stock',
        description:
            'PlayStation 5 Controller Skin High quality vinyl with air channel adhesive for easy bubble free install.',
        colors: ['White', 'Black', 'Blue'],
        sizes: ['S', 'M', 'L', 'XL'],
        images: [
            '/assets/images/product/product-2.png',
            '/assets/images/product/product-1.png',
            '/assets/images/product/product-2.png',
            '/assets/images/product/product-1.png',
            '/assets/images/product/product-1.png',
            '/assets/images/product/product-1.png',
        ],
    }

    // Add to Cart Function
    const addToCart = id => {
        setCart(prevCart => ({
            ...prevCart,
            [id]: (prevCart[id] || 0) + 1,
        }))
    }

    // Remove from Cart
    const decreaseQuantity = id => {
        setCart(prevCart => {
            if (prevCart[id] > 1) {
                return { ...prevCart, [id]: prevCart[id] - 1 }
            } else {
                const updatedCart = { ...prevCart }
                delete updatedCart[id]
                return updatedCart
            }
        })
    }

    const openModal = index => {
        setCurrentImageIndex(index)
        setModalOpen(true)
    }

    const closeModal = () => {
        setModalOpen(false)
    }

    const nextImage = () => {
        setCurrentImageIndex(
            prevIndex => (prevIndex + 1) % product.images.length,
        )
    }

    const prevImage = () => {
        setCurrentImageIndex(prevIndex =>
            prevIndex === 0 ? product.images.length - 1 : prevIndex - 1,
        )
    }

    return (
        <div className="product-container">
            <div className="row">
                <div className="col-md-6">
                    <div className="product-gallery">
                        <div className="product-gallery-item">
                            <Swiper
                                spaceBetween={10}
                                thumbs={{ swiper: thumbsSwiper }}
                                modules={[FreeMode, Thumbs]}
                                className="main-swiper">
                                {product.images.map((img, index) => (
                                    <SwiperSlide key={index}>
                                        <div className="image-wrapper">
                                            <img
                                                src={img}
                                                alt={`Product ${index + 1}`}
                                            />
                                            <button
                                                className="zoom-icon"
                                                onClick={() =>
                                                    openModal(index)
                                                }>
                                                <MdOutlineZoomOutMap />
                                            </button>
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                        <div className="product-list-gallery">
                            <Swiper
                                onSwiper={setThumbsSwiper}
                                spaceBetween={10}
                                slidesPerView={6}
                                freeMode
                                watchSlidesProgress
                                modules={[FreeMode, Thumbs]}
                                className="thumb-swiper">
                                {product.images.map((img, index) => (
                                    <SwiperSlide key={index}>
                                        <div className="thumb-image-list">
                                            <img
                                                src={img}
                                                alt={`Thumbnail ${index + 1}`}
                                                className="thumb-img"
                                            />
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="product-info">
                        <h1 className="product-title">{product.name}</h1>
                        <div className="product-review">
                            {[...Array(5)].map((_, i) => (
                                <IoStarSharp key={i} className="star-icon" />
                            ))}
                            <span>({product.reviews} Reviews)</span>
                        </div>
                        <div className="dynamic-product-price">
                            <span className="product-price">TK 120</span>
                            <span className="dynamic-product-dis-price">
                                TK 150
                            </span>
                        </div>
                        <p
                            className={`stock-status ${
                                product.stock === 'In Stock'
                                    ? 'in-stock'
                                    : 'out-stock'
                            }`}>
                            {product.stock}
                        </p>
                        <p className="product-description">
                            {product.description}
                        </p>

                        <div className="product-options">
                            <p>Colours:</p>
                            <div className="color-options">
                                {product.colors.map(color => (
                                    <button
                                        key={color}
                                        className={`color-btn ${
                                            selectedColor === color
                                                ? 'selected'
                                                : ''
                                        }`}
                                        onClick={() => setSelectedColor(color)}>
                                        {color}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="product-options">
                            <p>Size:</p>
                            <div className="size-options">
                                {product.sizes.map(size => (
                                    <button
                                        key={size}
                                        className={`size-btn ${
                                            selectedSize === size
                                                ? 'selected'
                                                : ''
                                        }`}
                                        onClick={() => setSelectedSize(size)}>
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="product-options">
                            <p>Category:</p>
                            <p>Monoj</p>
                        </div>

                        <div className="d-flex w-100 gap-2 mt-3">
                            <div className="dynamic-product-cart-items w-100">
                                {cart[product.id] ? (
                                    <div className="quantity-controls dynamic-product-carts">
                                        <button
                                            onClick={() =>
                                                decreaseQuantity(product.id)
                                            }>
                                            <FaMinus />
                                        </button>
                                        <span>{cart[product.id]}</span>
                                        <button
                                            onClick={() =>
                                                addToCart(product.id)
                                            }>
                                            <FaPlus />
                                        </button>
                                    </div>
                                ) : (
                                    <button
                                        className="add-to-cart dynamic-product-carts"
                                        onClick={() => addToCart(product.id)}>
                                        Add To Cart
                                    </button>
                                )}
                            </div>
                            <div className="product-buttons w-100">
                                <button className="buy-btn w-100">
                                    Buy Now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Fullscreen Modal */}

            <LayoutModal
                isOpen={modalOpen}
                onRequestClose={closeModal}
                className="modal-product"
                overlayClassName="overlay">
                <button className="close-btn" onClick={closeModal}>
                    <MdOutlineClose />
                </button>
                <button className="prev-btn" onClick={prevImage}>
                    <MdOutlineKeyboardArrowLeft />
                </button>
                <img
                    src={product.images[currentImageIndex]}
                    alt="Zoomed Product"
                    className="modal-img"
                />
                <button className="next-btn" onClick={nextImage}>
                    <MdOutlineKeyboardArrowRight />
                </button>
            </LayoutModal>
        </div>
    )
}

export default ProductDetails
