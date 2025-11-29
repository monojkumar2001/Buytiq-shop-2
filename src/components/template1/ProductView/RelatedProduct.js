import React, { useRef } from 'react'
import { FaArrowLeftLong, FaArrowRightLong } from 'react-icons/fa6'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/autoplay'
import { Autoplay, Navigation } from 'swiper'
import Product from '../Product'
import useSWR from 'swr'
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

const fetcher = url => fetch(url).then(res => res.json())

const RelatedProduct = ({
    shop,
    baseUri,
    category_id,
    product_id,
    relatedProducts: relatedFromProps,
}) => {
    const prevRef = useRef(null)
    const nextRef = useRef(null)

    // Fetch related products by category, excluding current product
    const shouldFetch = !(
        Array.isArray(relatedFromProps) && relatedFromProps.length > 0
    )
    const { data, error } = useSWR(
        shouldFetch && category_id && product_id
            ? `${baseUri}/api/products/related/${category_id}/${product_id}`
            : null,
        fetcher,
        shouldFetch
            ? {
                  dedupingInterval: 600000,
                  revalidateOnFocus: false,
                  shouldRetryOnError: false,
              }
            : null,
    )

    if (error) {
        console.error('Error fetching related products:', error)
        return <p>Error loading related products.</p>
    }

    if (!Array.isArray(relatedFromProps) && !data) {
        return (
            <section className="today-product cpb-7">
                <div className="container">
                    <div className="product-header d-flex align-items-center justify-content-between">
                        <div className="product-head">
                            <span>All The Time</span>
                            <h2>Related Products</h2>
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

                    {/* Skeleton loading */}
                    <div className="product-content">
                        <Swiper
                            modules={[Autoplay, Navigation]}
                            spaceBetween={30}
                            autoplay={{
                                delay: 3000,
                                disableOnInteraction: false,
                                pauseOnMouseEnter: false,
                            }}
                            loop={true}
                            navigation={{
                                prevEl: prevRef.current,
                                nextEl: nextRef.current,
                            }}
                            onBeforeInit={swiper => {
                                swiper.params.navigation.prevEl =
                                    prevRef.current
                                swiper.params.navigation.nextEl =
                                    nextRef.current
                            }}
                            breakpoints={{
                                1600: { slidesPerView: 5, spaceBetween: 30 },
                                1024: { slidesPerView: 5, spaceBetween: 20 },
                                768: { slidesPerView: 3, spaceBetween: 15 },
                                640: { slidesPerView: 2, spaceBetween: 10 },
                                0: { slidesPerView: 2, spaceBetween: 10 },
                            }}
                            className="mySwiper">
                            <SwiperSlide>
                                <Skeleton height={200} />
                            </SwiperSlide>
                            <SwiperSlide>
                                <Skeleton height={200} />
                            </SwiperSlide>
                            <SwiperSlide>
                                <Skeleton height={200} />
                            </SwiperSlide>
                            <SwiperSlide>
                                <Skeleton height={200} />
                            </SwiperSlide>
                            <SwiperSlide>
                                <Skeleton height={200} />
                            </SwiperSlide>
                        </Swiper>
                    </div>
                </div>
            </section>
        )
    }

    const relatedProducts = Array.isArray(relatedFromProps)
        ? relatedFromProps
        : Array.isArray(data?.data)
        ? data.data
        : []

    return (
        <section className="today-product cpb-7">
            <div className="container">
                <div className="product-header d-flex align-items-center justify-content-between">
                    <div className="product-head">
                        <span>All The Time</span>
                        <h2>Related Products</h2>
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
                            1600: { slidesPerView: 5, spaceBetween: 30 },
                            1024: { slidesPerView: 5, spaceBetween: 20 },
                            768: { slidesPerView: 3, spaceBetween: 15 },
                            640: { slidesPerView: 2, spaceBetween: 10 },
                            0: { slidesPerView: 2, spaceBetween: 10 },
                        }}
                        className="mySwiper">
                        {relatedProducts.length > 0 ? (
                            relatedProducts.map((product, index) => (
                                <SwiperSlide key={index}>
                                    <Product product={product} shop={shop} />
                                </SwiperSlide>
                            ))
                        ) : (
                            <div className="no-products">
                                No related products available.
                            </div>
                        )}
                    </Swiper>
                </div>
            </div>
        </section>
    )
}

export default RelatedProduct
