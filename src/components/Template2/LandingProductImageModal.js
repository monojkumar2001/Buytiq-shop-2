import React, { useState } from 'react'
import {
    MdOutlineZoomOutMap,
    MdOutlineKeyboardArrowLeft,
    MdOutlineKeyboardArrowRight,
    MdOutlineClose,
} from 'react-icons/md'

const LandingProductImageModal = ({
    isOpen,
    images,
    baseUri,
    onRequestClose,
}) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0)

    const nextImage = () => {
        setCurrentImageIndex(prevIndex => (prevIndex + 1) % images.length)
    }

    const prevImage = () => {
        setCurrentImageIndex(
            prevIndex => (prevIndex - 1 + images.length) % images.length,
        )
    }

    if (!isOpen) return null // If the modal is not open, render nothing
    const handleOverlayClick = e => {
        if (e.target.classList.contains('product-image-modal')) {
            onRequestClose()
        }
    }
    return (
        <div className="product-image-modal" onClick={handleOverlayClick}>
            <div className="product-image-modal-content">
                <button className="close-btn" onClick={onRequestClose}>
                    <MdOutlineClose />
                </button>
                <button className="prev-btn" onClick={prevImage}>
                    <MdOutlineKeyboardArrowLeft />
                </button>
                <div
                    className="modal-image-container"
                    onClick={e => e.stopPropagation()}>
                    <img
                        src={`${baseUri}/${images[currentImageIndex]?.image_path}`}
                        alt={`Zoomed Product ${currentImageIndex + 1}`}
                        className="product-image-modal-img"
                    />
                </div>
                <button className="next-btn" onClick={nextImage}>
                    <MdOutlineKeyboardArrowRight />
                </button>
            </div>
        </div>
    )
}

export default LandingProductImageModal
