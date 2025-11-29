import React, { useRef } from 'react'
import { FaArrowLeftLong, FaArrowRightLong } from 'react-icons/fa6'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/autoplay'
import { Navigation, Autoplay } from 'swiper'
import Link from 'next/link'
import useSWR from 'swr'
import Skeleton from 'react-loading-skeleton' // Import skeleton loader
import 'react-loading-skeleton/dist/skeleton.css' // CSS for skeleton loader

const fetcher = url => fetch(url).then(res => res.json())

const Categories = ({ shop, baseUri }) => {
    const prevRef = useRef(null)
    const nextRef = useRef(null)

    // Fetch categories using SWR
    const { data, error } = useSWR(
        shop?.id ? `${baseUri}/api/top-category/${shop.id}` : null, // Fetch if shop.id is available
        fetcher,
        {
            dedupingInterval: 600000,
            revalidateOnFocus: false,
            shouldRetryOnError: false,
        },
    )

    if (error) {
        console.error('Error fetching categories:', error)
        return <p>Error loading categories.</p>
    }

    if (!data) {
        return (
            <section className="categories cpb-7">
                <div className="container">
                    <div className="product-header d-flex align-items-center justify-content-between">
                        <div className="product-head">
                            <span>Categories</span>
                            <h2>Browse By Category</h2>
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

                    {/* Skeleton loading for categories */}
                    <div className="product-content">
                        <Swiper
                            modules={[Navigation, Autoplay]}
                            spaceBetween={30}
                            autoplay={{
                                delay: 3000,
                                disableOnInteraction: false,
                                pauseOnMouseEnter: true,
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
                                1024: { slidesPerView: 8, spaceBetween: 20 },
                                768: { slidesPerView: 4, spaceBetween: 15 },
                                640: { slidesPerView: 3, spaceBetween: 10 },
                                0: { slidesPerView: 3.5, spaceBetween: 10 },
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

    const categories = data.success ? data.data : []

    return (
        <section className="categories cpb-7">
            <div className="container">
                <div className="product-header d-flex align-items-center justify-content-between">
                    <div className="product-head">
                        <span>Categories</span>
                        <h2>Browse By Category</h2>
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
                            1024: { slidesPerView: 8, spaceBetween: 20 },
                            768: { slidesPerView: 4, spaceBetween: 15 },
                            640: { slidesPerView: 3, spaceBetween: 10 },
                            0: { slidesPerView: 2.2, spaceBetween: 10 },
                        }}
                        className="mySwiper">
                        {categories.length > 0 ? (
                            categories.map(category => (
                                <SwiperSlide key={category.id}>
                                    <Link
                                        href={`/category/${category.category.id}`}>
                                        <div className="dynamic-categories-item">
                                            <img
                                                src={
                                                    category.category.image
                                                        ? `${baseUri}/category_images/${category.category.image}`
                                                        : '/assets/dynamic-images/category.png'
                                                }
                                                alt={category.category.name}
                                                className="dynamic-categori-img"
                                            />
                                            <p>{category.category.name}</p>
                                        </div>
                                    </Link>
                                </SwiperSlide>
                            ))
                        ) : (
                            <SwiperSlide>
                                <div className="dynamic-categories-item">
                                    <img
                                        src="/assets/dynamic-images/category.png"
                                        alt="Default Category"
                                        className="dynamic-categori-img"
                                    />
                                    <p>No Categories</p>
                                </div>
                            </SwiperSlide>
                        )}
                    </Swiper>
                </div>
            </div>
        </section>
    )
}

export default Categories
