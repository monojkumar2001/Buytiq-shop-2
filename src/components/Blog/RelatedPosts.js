import React, { useRef } from 'react'
import { FaArrowLeftLong, FaArrowRightLong } from 'react-icons/fa6'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Navigation } from 'swiper'
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import useSWR from 'swr'
import Blog from './Blog'

const fetcher = url => fetch(url).then(res => res.json())

const RelatedPosts = ({ shop, baseUri, blog_id, category_id }) => {
    const prevRef = useRef(null)
    const nextRef = useRef(null)
    const { data, error, isLoading } = useSWR(
        `${baseUri}/api/blogs/related/${category_id}/${blog_id}`,
        fetcher,
    )

    return (
        <section className="single-recent-blog cpt-7 cpb-7">
            <div className="container">
                <div className="product-header d-flex align-items-center justify-content-between">
                    <div className="product-head">
                        <h2>Related Posts</h2>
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

                <div className="single-recent-content">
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
                            1600: { slidesPerView: 4, spaceBetween: 30 },
                            1024: { slidesPerView: 4, spaceBetween: 20 },
                            768: { slidesPerView: 3, spaceBetween: 15 },
                            640: { slidesPerView: 2, spaceBetween: 10 },
                            0: { slidesPerView: 2, spaceBetween: 10 },
                        }}
                        className="mySwiper">
                        {isLoading ? (
                            [...Array(4)].map((_, idx) => (
                                <SwiperSlide key={idx}>
                                    <Skeleton height={300} />
                                </SwiperSlide>
                            ))
                        ) : data?.data?.length > 0 ? (
                            data.data.map(blog => (
                                <SwiperSlide key={blog.id}>
                                    <Blog blog={blog} shop={shop} />
                                </SwiperSlide>
                            ))
                        ) : (
                            <p>No related blogs found.</p>
                        )}
                    </Swiper>
                </div>
            </div>
        </section>
    )
}

export default RelatedPosts
