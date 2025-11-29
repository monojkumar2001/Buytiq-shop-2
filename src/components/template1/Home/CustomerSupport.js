import React, { useEffect, useState } from 'react'
import { useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Navigation } from 'swiper'
import useSWR from 'swr'
import Skeleton from 'react-loading-skeleton' // Import skeleton loader
import 'react-loading-skeleton/dist/skeleton.css' // CSS for skeleton loader

const fetcher = url => fetch(url).then(res => res.json())

const CustomerSupport = ({ shop, baseUri, setLoading }) => {
    const prevRef = useRef(null)
    const nextRef = useRef(null)
    const { data, error } = useSWR(
        shop?.id ? `${baseUri}/api/customer-benefit-banners/${shop.id}` : null, // Only fetch if shop.id is available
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
        console.error('Error fetching Customer:', error)
        return <p>Error loading Customer.</p>
    }

    if (!data) {
        return (
            <section className="banner cpb-7">
                <div className="container">
                    <div className="customer-support-wrapper">
                        <div className="row">
                            <div className="col-md-4">
                                <Skeleton height={200} />
                            </div>
                            <div className="col-md-4">
                                <Skeleton height={200} />
                            </div>
                            <div className="col-md-4">
                                <Skeleton height={200} />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        )
    }

    const customerBenefits = data.success ? data.data : []

    return (
        <>
            <section className="customer-support  cpb-7">
                <div className="container">
                    <div className="customer-support-wrapper">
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
                                1024: { slidesPerView: 3, spaceBetween: 20 },
                                768: { slidesPerView: 3, spaceBetween: 15 },
                                640: { slidesPerView: 3, spaceBetween: 10 },
                                0: { slidesPerView: 1.4, spaceBetween: 10 },
                            }}
                            className="mySwiper">
                            {customerBenefits.length > 0 ? (
                                customerBenefits.map((item, index) => {
                                    return (
                                        <SwiperSlide key={index}>
                                            <div className="customer-support-item">
                                                <div className="support-item-icon">
                                                    <img
                                                        src={`${baseUri}/storage/${item.image}`}
                                                        alt={item.name}
                                                    />
                                                </div>
                                                <div className="support-content-item">
                                                    <h4>{item.name}</h4>
                                                    <p>
                                                        {item.short_description}
                                                    </p>
                                                </div>
                                            </div>
                                        </SwiperSlide>
                                    )
                                })
                            ) : (
                                <>
                                    <SwiperSlide>
                                        <div className="customer-support-item">
                                            <div className="support-item-icon">
                                                <img
                                                    src={`/assets/dynamic-images/support1.png`}
                                                    alt="customer support"
                                                />
                                            </div>
                                            <div className="support-content-item">
                                                <h4>FREE AND FAST DELIVERY</h4>
                                                <p>
                                                    Free delivery for all orders
                                                    over 1000 BDT
                                                </p>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="customer-support-item">
                                            <div className="support-item-icon">
                                                <img
                                                    src={`/assets/dynamic-images/support2.png`}
                                                    alt="customer support"
                                                />
                                            </div>
                                            <div className="support-content-item">
                                                <h4>24/7 CUSTOMER SERVICE</h4>
                                                <p>
                                                    Friendly 24/7 customer
                                                    support
                                                </p>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="customer-support-item">
                                            <div className="support-item-icon">
                                                <img
                                                    src={`/assets/dynamic-images/support3.png`}
                                                    alt="customer support"
                                                />
                                            </div>
                                            <div className="support-content-item">
                                                <h4>MONEY BACK GUARANTEE</h4>
                                                <p>
                                                    We reurn money within 30
                                                    days
                                                </p>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                </>
                            )}
                        </Swiper>
                    </div>
                </div>
            </section>
        </>
    )
}

export default CustomerSupport
