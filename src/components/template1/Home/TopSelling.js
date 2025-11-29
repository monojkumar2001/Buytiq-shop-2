import React, { useRef } from 'react'
import { FaArrowLeftLong, FaArrowRightLong } from 'react-icons/fa6'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Navigation } from 'swiper'
import Product from '../Product'
import useSWR from 'swr'
import Skeleton from 'react-loading-skeleton' // Import skeleton loader
import 'react-loading-skeleton/dist/skeleton.css' // CSS for skeleton loader

const fetcher = url => fetch(url).then(res => res.json())

const TopSelling = ({ shop, baseUri }) => {
    const prevRef = useRef(null)
    const nextRef = useRef(null)

    // SWR hook to fetch top selling products
    const { data, error } = useSWR(
        shop?.id ? `${baseUri}/api/top-selling-product/${shop.id}` : null,
        fetcher,
        {
            dedupingInterval: 600000,
            revalidateOnFocus: false,
            shouldRetryOnError: false,
        },
    )

    if (error) {
        console.error('Error fetching top selling products:', error)
        return <p>Error loading top selling products.</p>
    }

    if (!data) {
        return (
            <section className="today-product cpb-7">
                <div className="container">
                    <div className="product-header d-flex align-items-center justify-content-between">
                        <div className="product-head">
                            <span>All The Time</span>
                            <h2>Top Selling Products</h2>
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

                    {/* Skeleton loading for top selling products */}
                    <div className="product-content">
                        <Swiper
                            modules={[Navigation]}
                            spaceBetween={30}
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

    const topSellingProducts = data.success ? data.data : []

    return (
        <section className="today-product cpb-7">
            <div className="container">
                <div className="product-header d-flex align-items-center justify-content-between">
                    <div className="product-head">
                        <span>All The Time</span>
                        <h2>Top Selling Products</h2>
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
                        {topSellingProducts.length > 0 ? (
                            topSellingProducts.map((item, index) => (
                                <SwiperSlide key={index}>
                                    <Product
                                        product={item.product}
                                        shop={shop}
                                    />
                                </SwiperSlide>
                            ))
                        ) : (
                            <div className="no-products">
                                No top-selling products available.
                            </div>
                        )}
                    </Swiper>
                </div>
            </div>
        </section>
    )
}

export default TopSelling
