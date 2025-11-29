import React, { useRef } from 'react'
import { FaArrowLeftLong, FaArrowRightLong } from 'react-icons/fa6'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Pagination, Autoplay, Navigation } from 'swiper/modules'
import Product from './Product'

const RelatedProduct = () => {
    const prevRef = useRef(null)
    const nextRef = useRef(null)
    return (
        <section className="today-product cpy-6">
            <div className="container">
                <div className="product-header d-flex align-items-center justify-content-between">
                    <div className="product-head">
                        <h2>Related Product</h2>
                    </div>
                    <div className="product-pagination-btn d-flex align-items-center gap-2">
                        <div className="prev" ref={prevRef}>
                            <span>
                                <FaArrowLeftLong />
                            </span>
                        </div>
                        <div className="next" ref={nextRef}>
                            <span>
                                <FaArrowRightLong />
                            </span>
                        </div>
                    </div>
                </div>
                <div className="product-content">
                    <Swiper
                        modules={[Navigation]}
                        spaceBetween={30}
                        navigation={{
                            prevEl: prevRef.current,
                            nextEl: nextRef.current,
                        }}
                        onBeforeInit={swiper => {
                            swiper.params.navigation.prevEl = prevRef.current
                            swiper.params.navigation.nextEl = nextRef.current
                        }}
                        breakpoints={{
                            1024: { slidesPerView: 5, spaceBetween: 20 },
                            768: { slidesPerView: 3, spaceBetween: 15 },
                            640: { slidesPerView: 2, spaceBetween: 10 },
                            0: { slidesPerView: 2, spaceBetween: 10 },
                        }}
                        className="mySwiper">
                        {[...Array(6)].map((_, index) => (
                            <SwiperSlide key={index}>
                                <Product index={index} />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    )
}

export default RelatedProduct
