import React, { useEffect, useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import { Pagination, Autoplay, Navigation } from 'swiper'
import Link from 'next/link'
import useSWR from 'swr'
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css' // CSS for skeleton loader
// import { Pagination,  } from 'swiper/modules'
import { FaArrowLeftLong, FaArrowRightLong } from 'react-icons/fa6'

const fetcher = url => fetch(url).then(res => res.json())

const Landing1Banner = ({ shop, baseUri, setLoading }) => {
    const prevRef = useRef(null)
    const nextRef = useRef(null)
    const { data, error } = useSWR(
        shop?.id ? `${baseUri}/api/home-sliders/${shop.id}` : null, // Only fetch if shop.id is available
        fetcher,
        {
            dedupingInterval: 600000, // 10 মিনিটের মধ্যে পুনরায় একই API কল করবে না
            revalidateOnFocus: false, // ট্যাবে ফিরে এলে পুনরায় রিকোয়েস্ট পাঠাবে না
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
        console.error('Error fetching sliders:', error)
        return <p>Error loading sliders.</p>
    }

    if (!data) {
        return (
            <section className="banner cpb-7">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <Skeleton height={512} />
                        </div>
                    </div>
                </div>
            </section>
        )
    }

    const sliders = data.success ? data.data : []

    return (
        <section className="landing-banner">
            <div className="landing-banner-wrapper">
                <div className="landing-bg-img">
                    <img src="/assets/dynamic-images/landing.jpg    " alt="" />
                </div>
                <div className="landing-banner-content">
                    <h2>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Odit explicabo incidunt doloremque sint,
                    </h2>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipisicing
                        elit. Dignissimos consequuntur consequatur ipsam quaerat
                        sequi voluptate magni maiores sit optio repellendus.
                    </p>
                    <Link href="/#product">
                        <a className="custom-btn landing-banner-btn">
                            <span> Buy Now</span>
                        </a>
                    </Link>
                </div>
            </div>
        </section>
    )
}

export default Landing1Banner
