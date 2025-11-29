import React, { useEffect, useState, useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import { Navigation } from 'swiper'
import useSWR from 'swr'
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import { IoMdClose } from 'react-icons/io'

const fetcher = url => fetch(url).then(res => res.json())

const LandingProductGallery = ({ shop, product, baseUri, setLoading }) => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedImage, setSelectedImage] = useState(null)
    const prevRef = useRef(null)
    const nextRef = useRef(null)

    if (!product) {
        return (
            <section className="banner">
                <div className="container">
                    <div className="row">
                        <div className="col-md-4">
                            <Skeleton height={300} />
                            <Skeleton width="60%" height={50} />
                        </div>
                    </div>
                </div>
            </section>
        )
    }

    return (
        <>
            <section className="new-arrival-banner cpb-7 cpt-6">
                <div className="container">
                    <div className="landing-product-header">
                        <h1>Product Gallery</h1>
                    </div>
                    <div className="landing-product-gallery">
                        {product.images.length > 0 ? (
                            product.images.map(img => (
                                <div
                                    className="banner-item landing-img-item"
                                    onClick={() => {
                                        setSelectedImage(
                                            `${baseUri}/${img.image_path}`,
                                        )
                                        setIsModalOpen(true)
                                    }}>
                                    <img
                                        src={`${baseUri}/${img.image_path}`}
                                        alt={`Slide ${img.id}`}
                                        className="gallery-image"
                                    />
                                </div>
                            ))
                        ) : (
                            <div className="banner-item">
                                <img
                                    src="/assets/dynamic-images/banner-1.webp"
                                    alt="Default"
                                />
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Full-Screen Modal */}
            {isModalOpen && (
                <div
                    className="model-overlay"
                    onClick={() => setIsModalOpen(false)}>
                    <div
                        className="modal-content-img custom-content-wrapper"
                        onClick={e => e.stopPropagation()}>
                        <img
                            src={selectedImage}
                            alt="Full View"
                            className="full-image"
                        />
                        <button
                            className="close-btn"
                            onClick={() => setIsModalOpen(false)}>
                            <IoMdClose />
                        </button>
                    </div>
                </div>
            )}
        </>
    )
}

export default LandingProductGallery
