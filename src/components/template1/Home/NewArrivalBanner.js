import React, { useEffect } from 'react'
import { useRef } from 'react'

import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Navigation } from 'swiper'
import useSWR from 'swr'
import Skeleton from 'react-loading-skeleton' // Import skeleton loader
import 'react-loading-skeleton/dist/skeleton.css' // CSS for skeleton loader
import Link from 'next/link'

const fetcher = url => fetch(url).then(res => res.json())

const NewArrivalBanner = ({ shop, baseUri, setLoading }) => {
    const prevRef = useRef(null)
    const nextRef = useRef(null)
    const { data, error } = useSWR(
        shop?.id ? `${baseUri}/api/new-arrival-banners/${shop.id}` : null, // Only fetch if shop.id is available
        fetcher,
        {
            dedupingInterval: 600000,
            revalidateOnFocus: false,
            shouldRetryOnError: false,
        },
    )

    useEffect(() => {
        if (data || error) {
            setLoading(false) // Hide loading when data or error is available
        } else {
            setLoading(true) // Show loading while waiting for data
        }
    }, [data, error, setLoading])

    if (error) {
        console.error('Error fetching arrival banners:', error)
        return <p>Error loading arrival banners.</p>
    }

    if (!data) {
        return (
            <section className="banner cpb-7">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-4">
                            <Skeleton height={300} />
                        </div>
                        <div className="col-lg-4">
                            <Skeleton height={300} />
                        </div>
                        <div className="col-lg-4">
                            <Skeleton height={300} />
                        </div>
                    </div>
                </div>
            </section>
        )
    }
    const arrivalBanners = data.success ? data.data : []
    return (
        <>
            <section className="new-arrival-banner cpb-7">
                <div className="container">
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
                            1024: { slidesPerView: 3, spaceBetween: 20 },
                            768: { slidesPerView: 3, spaceBetween: 15 },
                            640: { slidesPerView: 2, spaceBetween: 10 },
                            0: { slidesPerView: 1.3, spaceBetween: 10 },
                        }}
                        className="mySwiper">
                        {arrivalBanners.length > 0 ? (
                            arrivalBanners.map(banner => (
                                <SwiperSlide key={banner.id}>
                                    <Link href={banner.link || '#'}>
                                        <div className="banner-item new-banner">
                                            <img
                                                src={`${baseUri}/storage/${banner.image}`}
                                                alt={`Slide ${banner.id}`}
                                            />
                                        </div>
                                    </Link>
                                </SwiperSlide>
                            ))
                        ) : (
                            <>
                                <SwiperSlide>
                                    <Link href={'/'}>
                                        <div className="banner-item new-banner">
                                            <img
                                                src="/assets/dynamic-images/banner-1.webp"
                                                alt="Default"
                                            />
                                        </div>
                                    </Link>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <Link href={'/'}>
                                        <div className="banner-item new-banner">
                                            <img
                                                src="/assets/dynamic-images/banner-2.webp"
                                                alt="Default"
                                            />
                                        </div>
                                    </Link>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <Link href={'/'}>
                                        <div className="banner-item new-banner">
                                            <img
                                                src="/assets/dynamic-images/banner-3.webp"
                                                alt="Default"
                                            />
                                        </div>
                                    </Link>
                                </SwiperSlide>
                            </>
                        )}
                    </Swiper>
                </div>
            </section>
        </>
    )
}

export default NewArrivalBanner
