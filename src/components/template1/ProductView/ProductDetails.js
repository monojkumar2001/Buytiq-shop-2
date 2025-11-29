import React, { useState, useEffect } from 'react'
import { FaStar, FaCheckCircle, FaLinkedin } from 'react-icons/fa'
import { IoIosStar } from 'react-icons/io'

import {
    FaFacebook,
    FaMinus,
    FaPlus,
    FaTwitter,
    FaWhatsapp,
} from 'react-icons/fa'
import { IoStarSharp } from 'react-icons/io5'
import LayoutModal from './LayoutModal'
import toast from 'react-hot-toast'
import OrderModal from './OrderModal'
import Modal from 'react-bootstrap/Modal'

import {
    MdOutlineZoomOutMap,
    MdOutlineClose,
    MdOutlineKeyboardArrowLeft,
    MdOutlineKeyboardArrowRight,
} from 'react-icons/md'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import SwiperCore, { FreeMode, Thumbs } from 'swiper'
import ProductImageModal from './ProductImageModal'

const ProductDetails = ({
    product,
    shop,
    baseUri,
    average_rating,
    reviews_count,
}) => {
    const [thumbsSwiper, setThumbsSwiper] = useState(null)
    const [selectedSize, setSelectedSize] = useState('')
    const [selectedColor, setSelectedColor] = useState('')
    const [cart, setCart] = useState([])
    const [modalOpen, setModalOpen] = useState(false)
    const [currentImageIndex, setCurrentImageIndex] = useState(0)

    const [isModalOpen, setIsModalOpen] = useState(false)
    const openModal = () => setIsModalOpen(true)
    const closeModal = () => setIsModalOpen(false)

    const shareUrl = typeof window !== 'undefined' ? window.location.href : ''
    const encodedUrl = encodeURIComponent(shareUrl)
    const title = `Check out this product: ${product?.name}`
    const isMobile =
        typeof navigator !== 'undefined' &&
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
            navigator.userAgent,
        )
    const shareText = encodeURIComponent(title)
    const whatsappUrl = isMobile
        ? `https://wa.me/?text=${shareText}%20${encodedUrl}`
        : `https://web.whatsapp.com/send?text=${shareText}%20${encodedUrl}`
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
    const handleWhatsAppOrder = () => {
        const phoneRaw = product?.whatsapp_order || shop?.whatsapp_order || ''
        const phone = (phoneRaw || '').replace(/\D/g, '')
        const quantity = getQuantity() > 0 ? getQuantity() : 1
        const imageUrl =
            product.images && product.images.length > 0
                ? `${baseUri}/${product.images[0].image_path}`
                : ''
        const currency = shop?.country == 1 ? '৳' : '$'
        const lines = [
            `Product: ${product?.name || ''}`,
            `Price: ${currency} ${selectedPrice}`,
            selectedSize ? `Size: ${selectedSize}` : '',
            selectedColor ? `Color: ${selectedColor}` : '',
            `Quantity: ${quantity}`,
            shareUrl ? `Link: ${shareUrl}` : '',
            // imageUrl ? `Image: ${imageUrl}` : '',
        ].filter(Boolean)
        const text = encodeURIComponent(lines.join('\n'))
        let url = ''
        if (phone) {
            url = isMobile
                ? `https://wa.me/${phone}?text=${text}`
                : `https://web.whatsapp.com/send?phone=${phone}&text=${text}`
        } else {
            url = isMobile
                ? `https://wa.me/?text=${text}`
                : `https://web.whatsapp.com/send?text=${text}`
        }
        window.open(url, '_blank', 'noopener,noreferrer')
    }
    const productStatus = product.quantity - product.sold_count
    const [selectedPrice, setSelectedPrice] = useState(
        Number(product.current_price),
    )
    // Load cart from local storage
    const loadCart = () => {
        const storedCart = JSON.parse(localStorage.getItem('cart')) || []
        setCart(storedCart)
    }

    useEffect(() => {
        loadCart()

        const handleCartUpdate = () => {
            loadCart()
        }

        window.addEventListener('cartUpdated', handleCartUpdate)
        return () => window.removeEventListener('cartUpdated', handleCartUpdate)
    }, [])

    const addToCart = () => {
        const hasSize = product.sizes && product.sizes.length > 0
        const hasColor = product.colors && product.colors.length > 0

        if ((hasSize && !selectedSize) || (hasColor && !selectedColor)) {
            alert('Please select a size and color before adding to cart.')
            return
        }

        let updatedCart = [...cart]
        const productKey = `${
            product.id
        }-${selectedSize?.toString()}-${selectedColor?.toString()}`

        const existingProduct = updatedCart.find(
            item => item.key === productKey,
        )

        // Get the first image of the product
        const productImage =
            product.images && product.images.length > 0
                ? `${baseUri}/${product.images[0].image_path}`
                : '/assets/images/product/default-image.png'

        if (existingProduct) {
            existingProduct.quantity += 1
        } else {
            updatedCart.push({
                key: productKey,
                id: product.id,
                name: product.name,
                price: selectedPrice,
                size: selectedSize,
                color: selectedColor,
                quantity: 1,
                image: productImage,
            })
        }

        localStorage.setItem('cart', JSON.stringify(updatedCart))
        setCart(updatedCart)
        toast.success('Product Add To Cart Success!', {
            duration: 4000,
            position: 'top-right',
        })
        window.dispatchEvent(new Event('cartUpdated'))
    }

    // Decrease Quantity in Cart
    const decreaseQuantity = () => {
        let updatedCart = [...cart]
        const productKey = `${product.id}-${selectedSize}-${selectedColor}`
        const productIndex = updatedCart.findIndex(
            item => item.key === productKey,
        )

        if (productIndex !== -1) {
            updatedCart[productIndex].quantity -= 1

            if (updatedCart[productIndex].quantity <= 0) {
                updatedCart.splice(productIndex, 1)
                toast.error('Product removed from cart.', {
                    duration: 4000,
                    position: 'top-right',
                })
            } else {
                toast.success('Cart updated successfully.', {
                    duration: 4000,
                    position: 'top-right',
                })
            }
        }

        localStorage.setItem('cart', JSON.stringify(updatedCart))
        setCart(updatedCart)
        window.dispatchEvent(new Event('cartUpdated'))
    }

    // Get quantity for selected variant
    const getQuantity = () => {
        const productKey = `${product.id}-${selectedSize}-${selectedColor}`
        const cartItem = cart.find(item => item.key === productKey)
        return cartItem ? cartItem.quantity : 0
    }

    // Set default selections on page load
    useEffect(() => {
        if (product.sizes && product.sizes.length > 0) {
            setSelectedSize(product.sizes[0].size_name)
        }
        if (product.colors && product.colors.length > 0) {
            setSelectedColor(product.colors[0].color_name)
        }
    }, [product])

    // Update price dynamically when size or color changes
    useEffect(() => {
        let basePrice = Number(product.current_price) // Ensure it's a number
        let sizeData = product.sizes?.find(
            size => size.size_name === selectedSize,
        ) || { price: 0 }
        let colorData = product.colors?.find(
            color => color.color_name === selectedColor,
        ) || { price: 0 }

        let sizePrice = sizeData ? Number(sizeData.price) : 0
        let colorPrice = colorData ? Number(colorData.price) : 0
        let finalPrice = basePrice + sizePrice + colorPrice
        setSelectedPrice(finalPrice) // Update state
    }, [selectedSize, selectedColor, product])

    // Truncate Description to 25 words
    const truncateDescription = (description, wordLimit = 25) => {
        const words = description.split(' ')
        if (words.length > wordLimit) {
            return words.slice(0, wordLimit).join(' ') + '...'
        }
        return description
    }
    const truncatedDescription = truncateDescription(product.description, 25)

    const handleBtnScroll = e => {
        const scrollPercentage =
            (e.target.scrollTop /
                (e.target.scrollHeight - e.target.clientHeight)) *
            100

        if (scrollPercentage >= 90 && !loading && hasMore) {
            setPage(prev => prev + 1)
        }
    }
    const [showProductBtn, setShowProductBtn] = useState(true)
    const [lastScrollY, setLastScrollY] = useState(0)
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > lastScrollY && window.scrollY > 100) {
                // নিচে scroll করলে hide
                setShowProductBtn(false)
            } else {
                // উপরে scroll করলে show
                setShowProductBtn(true)
            }
            setLastScrollY(window.scrollY)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [lastScrollY])
    return (
        <div className="product-container">
            <div className="row">
                <div className="col-lg-6">
                    <div className="product-gallery">
                        <div className="product-gallery-item">
                            <Swiper
                                spaceBetween={10}
                                thumbs={{ swiper: thumbsSwiper }}
                                modules={[FreeMode, Thumbs]}
                                className="main-swiper">
                                {product.video &&
                                    product.video.includes('youtube.com') && (
                                        <SwiperSlide>
                                            <div className="video-wrapper">
                                                <iframe
                                                    width="100%"
                                                    height="450"
                                                    src={`https://www.youtube.com/embed/${new URL(
                                                        product.video,
                                                    ).searchParams.get(
                                                        'v',
                                                    )}?rel=0&modestbranding=1&showinfo=0&controls=1&autoplay=0`}
                                                    title="Product Video"
                                                    frameBorder="0"
                                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                    allowFullScreen></iframe>
                                            </div>
                                        </SwiperSlide>
                                    )}

                                {product.images.map((img, index) => (
                                    <SwiperSlide key={index}>
                                        <div className="image-cont-item">
                                            <div className="image-wrapper">
                                                <img
                                                    src={`${baseUri}/${img.image_path}`}
                                                    alt={`Product ${index + 1}`}
                                                />
                                                <button
                                                    className="zoom-icon"
                                                    onClick={() =>
                                                        setModalOpen(true)
                                                    }>
                                                    <MdOutlineZoomOutMap />
                                                </button>
                                            </div>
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
                                {product.video &&
                                    product.video.includes('youtube.com') && (
                                        <SwiperSlide>
                                            <div className="thumb-video-list">
                                                <img
                                                    src={`https://img.youtube.com/vi/${new URL(
                                                        product.video,
                                                    ).searchParams.get(
                                                        'v',
                                                    )}/hqdefault.jpg`}
                                                    alt="Video Thumbnail"
                                                    className="thumb-img"
                                                />
                                            </div>
                                        </SwiperSlide>
                                    )}

                                {product.images.map((img, index) => (
                                    <SwiperSlide key={index}>
                                        <div className="thumb-image-list">
                                            <img
                                                src={`${baseUri}/${img.image_path}`}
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

                <div className="col-lg-6">
                    <div className="product-info">
                        <h1 className="product-title">{product.name}</h1>
                        <div className="product-share-wrapper">
                            {product.category.name ? (
                                <div className="product-options">
                                    <b>Category:</b>
                                    <p>{product.category.name}</p>
                                </div>
                            ) : (
                                ''
                            )}
                        </div>
                        {/* <div className="product-share-wrapper pt-2">
                            {product.warranty ? (
                                <div className="product-options">
                                    <b>Warranty:</b>
                                    <p>{product.warranty}</p>
                                </div>
                            ) : (
                                ''
                            )}
                        </div> */}
                        <div className="product-review">
                            {reviews_count == 0 ? (
                                ''
                            ) : (
                                <>
                                    {[...Array(5)].map((_, i) => (
                                        <IoIosStar
                                            key={i}
                                            className={
                                                i < Math.round(average_rating)
                                                    ? 'filled-star'
                                                    : 'empty-star'
                                            }
                                        />
                                    ))}
                                    <span>({reviews_count} Reviews)</span>
                                </>
                            )}
                        </div>
                        <div className="dynamic-product-price">
                            <span className="product-price">
                                {shop.country == 1 ? '৳' : '$'}
                                {selectedPrice}
                            </span>
                            {product.old_price && (
                                <span className="dynamic-product-dis-price">
                                    {shop.country == 1 ? '৳' : '$'}{' '}
                                    {product.old_price}
                                </span>
                            )}
                        </div>
                        {/* Total product and sold product */}
                        <div className="product-quantity">
                            <p>
                                <strong>Total:</strong> {product.quantity}
                            </p>
                            <p>
                                <strong>Sold:</strong> {product.sold_count}
                            </p>
                        </div>
                        {/* Stock Status */}
                        <p
                            className={`stock-status ${
                                productStatus > 10
                                    ? 'in-stock'
                                    : productStatus <= 10 && productStatus > 0
                                    ? 'limited-stock'
                                    : 'out-stock'
                            }`}>
                            {productStatus > 10
                                ? 'In Stock'
                                : productStatus <= 10 && productStatus > 0
                                ? 'Limited Stock'
                                : 'Out of Stock'}
                        </p>
                        {/* Truncated Product Description with HTML rendering */}
                        <div
                            className="product-description"
                            dangerouslySetInnerHTML={{
                                __html: truncatedDescription,
                            }}
                        />
                        {/* Size Selection */}
                        {product.product_sizes ? (
                            <div className="product-options">
                                <p>Size:</p>
                                <div className="size-options">
                                    {product.sizes.map((size, index) => (
                                        <button
                                            key={index}
                                            className={`size-btn ${
                                                selectedSize === size.size_name
                                                    ? 'selected'
                                                    : ''
                                            }`}
                                            onClick={() =>
                                                setSelectedSize(size.size_name)
                                            }>
                                            {size.size_name}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            ''
                        )}
                        {/* Color Selection */}
                        {product.product_colors ? (
                            <div className="product-options">
                                <p>Color:</p>
                                <div className="color-options">
                                    {product.colors.map((color, index) => (
                                        <button
                                            key={index}
                                            className={`color-btn ${
                                                selectedColor ===
                                                color.color_name
                                                    ? 'selected'
                                                    : ''
                                            }`}
                                            onClick={() =>
                                                setSelectedColor(
                                                    color.color_name,
                                                )
                                            }>
                                            {color.color_name}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            ''
                        )}{' '}
                        {/* Add to Cart */}
                        {productStatus > 0 ? (
                            <div className={`product-buttons-wrapp`}>
                                <div className="d-flex w-100 gap-3">
                                    <div className="dynamic-product-cart-items w-100">
                                        {getQuantity() > 0 ? (
                                            <div className="quantity-controls dynamic-product-carts">
                                                <button
                                                    onClick={decreaseQuantity}>
                                                    <FaMinus />
                                                </button>
                                                <span>{getQuantity()}</span>
                                                <button onClick={addToCart}>
                                                    <FaPlus />
                                                </button>
                                            </div>
                                        ) : (
                                            <button
                                                className="add-to-cart dynamic-product-carts"
                                                onClick={addToCart}>
                                                Add To Cart
                                            </button>
                                        )}
                                    </div>

                                    <div className="product-buttons w-100">
                                        <button
                                            className="buy-btn w-100"
                                            onClick={openModal}>
                                            Buy Now
                                        </button>
                                    </div>
                                    <div className="product-buttons product-buttons-whatsapp">
                                        <button
                                            className="buy-btn"
                                            onClick={handleWhatsAppOrder}>
                                            <FaWhatsapp />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="out-of-stock">
                                <p>Out of Stock</p>
                            </div>
                        )}
                        <div className="product-share-items">
                            <p> Share Social Media:-</p>
                            <ul>
                                <li>
                                    <a
                                        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        title="Share on Facebook">
                                        <FaFacebook />
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${shareText}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        title="Share on Twitter">
                                        <FaTwitter />
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href={whatsappUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        title="Share on WhatsApp">
                                        <FaWhatsapp />
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        title="Share on LinkedIn">
                                        <FaLinkedin />
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            {/* Order now Modal */}

            <Modal show={isModalOpen} onHide={closeModal} size="lg">
                <OrderModal
                    closeModal={closeModal}
                    onRequestClose={closeModal}
                    product={product}
                    shop={shop}
                    baseUri={baseUri}
                    selectedSize={selectedSize}
                    selectedColor={selectedColor}
                    selectedPrice={selectedPrice}
                />
            </Modal>

            <ProductImageModal
                onRequestClose={() => setModalOpen(false)}
                isOpen={modalOpen}
                images={product.images} // Pass the array of images
                baseUri={baseUri} // Pass the base URI where the images are hosted
            />
        </div>
    )
}

export default ProductDetails
