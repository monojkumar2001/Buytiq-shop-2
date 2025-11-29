import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import useSWR from 'swr'
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import { FaArrowLeftLong, FaArrowRightLong } from 'react-icons/fa6'

const fetcher = url => fetch(url).then(res => res.json())

const BannerAlternative = ({ shop, baseUri, setLoading }) => {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isAutoPlaying, setIsAutoPlaying] = useState(true)

    const { data, error } = useSWR(
        shop?.id ? `${baseUri}/api/home-sliders/${shop.id}` : null,
        fetcher,
        {
            dedupingInterval: 600000,
            revalidateOnFocus: false,
        },
    )

    useEffect(() => {
        if (data || error) {
            setLoading(false)
        } else {
            setLoading(true)
        }
    }, [data, error, setLoading])

    const sliders = data?.success ? data.data : []
    const slides =
        sliders.length > 0
            ? sliders
            : [
                  {
                      id: 1,
                      image: '/assets/dynamic-images/banner-item-1.webp',
                      link: '/',
                  },
                  {
                      id: 2,
                      image: '/assets/dynamic-images/banner-item-2.webp',
                      link: '/',
                  },
                  {
                      id: 3,
                      image: '/assets/dynamic-images/banner-item-3.webp',
                      link: '/',
                  },
              ]

    // Auto slide every 3 seconds
    useEffect(() => {
        if (!isAutoPlaying || slides.length <= 1) return

        const interval = setInterval(() => {
            setCurrentIndex(prev => (prev + 1) % slides.length)
        }, 3000)

        return () => clearInterval(interval)
    }, [isAutoPlaying, slides.length])

    const goToSlide = index => {
        setCurrentIndex(index)
        setIsAutoPlaying(true) // Resume autoplay after manual navigation
    }

    const goToPrevious = () => {
        setCurrentIndex(prev => (prev - 1 + slides.length) % slides.length)
        setIsAutoPlaying(true)
    }

    const goToNext = () => {
        setCurrentIndex(prev => (prev + 1) % slides.length)
        setIsAutoPlaying(true)
    }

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

    const isDefaultSlider = sliders.length === 0

    return (
        <section className="banner cpb-7">
            <div className="container">
                <div className="row">
                    <div className="col-md-12">
                        <div className="banner-wrapper banner-hero-wrapper position-relative">
                            {/* Slides */}
                            <div className="custom-slider-wrapper">
                                {slides.map((slide, index) => (
                                    <div
                                        key={slide.id}
                                        className={`custom-slide ${
                                            index === currentIndex
                                                ? 'active'
                                                : ''
                                        }`}
                                        style={{
                                            position:
                                                index === currentIndex
                                                    ? 'relative'
                                                    : 'absolute',
                                            top: 0,
                                            left: 0,
                                            width: '100%',
                                            opacity:
                                                index === currentIndex ? 1 : 0,
                                            transition:
                                                'opacity 0.6s ease-in-out',
                                            zIndex:
                                                index === currentIndex ? 1 : 0,
                                        }}>
                                        <Link href={slide.link || '#'}>
                                            <div className="banner-item">
                                                <img
                                                    src={
                                                        isDefaultSlider
                                                            ? slide.image
                                                            : `${baseUri}/storage/${slide.image}`
                                                    }
                                                    alt={`Slide ${slide.id}`}
                                                    loading={
                                                        index === 0
                                                            ? 'eager'
                                                            : 'lazy'
                                                    }
                                                />
                                            </div>
                                        </Link>
                                    </div>
                                ))}
                            </div>

                            {/* Navigation Arrows */}
                            {slides.length > 1 && (
                                <div className="banner-pagination-btn">
                                    <div
                                        className="prev"
                                        onClick={goToPrevious}>
                                        <span>
                                            <FaArrowLeftLong />
                                        </span>
                                    </div>
                                    <div className="next" onClick={goToNext}>
                                        <span>
                                            <FaArrowRightLong />
                                        </span>
                                    </div>
                                </div>
                            )}

                            {/* Pagination Dots */}
                            {slides.length > 1 && (
                                <div className="custom-pagination">
                                    {slides.map((_, index) => (
                                        <button
                                            key={index}
                                            className={`pagination-dot ${
                                                index === currentIndex
                                                    ? 'active'
                                                    : ''
                                            }`}
                                            onClick={() => goToSlide(index)}
                                            style={{
                                                width:
                                                    index === currentIndex
                                                        ? '24px'
                                                        : '8px',
                                                height: '8px',
                                                borderRadius: '4px',
                                                border: 'none',
                                                backgroundColor:
                                                    index === currentIndex
                                                        ? 'var(--primary-color, #007bff)'
                                                        : 'rgba(255, 255, 255, 0.5)',
                                                margin: '0 4px',
                                                cursor: 'pointer',
                                                transition: 'all 0.3s ease',
                                            }}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .custom-slider-wrapper {
                    position: relative;
                    width: 100%;
                    overflow: hidden;
                }

                .custom-pagination {
                    position: absolute;
                    bottom: 20px;
                    left: 50%;
                    transform: translateX(-50%);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 1;
                }

                .banner-pagination-btn {
                    z-index: 10;
                }
            `}</style>
        </section>
    )
}

export default BannerAlternative
