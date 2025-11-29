import React, { useState, useEffect } from 'react'
import useSWR from 'swr'
import Product from '@/components/template1/Product'
import Layout from './Layout'
import { TbMoodSad2 } from 'react-icons/tb'
import Head from 'next/head'

// Fetcher function for SWR
const fetcher = url => fetch(url).then(res => res.json())

function SearchPage({ shop, query }) {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const [loading, setLoading] = useState(true)
    const apiUrl = `${baseUri}/api/search/products?shop_id=${shop?.id}&query=${query}`

    const { data, error } = useSWR(apiUrl, fetcher)

    // Update loading state when data is fetched
    useEffect(() => {
        if (data || error) {
            setLoading(false)
        }
    }, [data, error])

    // if (error) return <div>Error loading products. Please try again later.</div>;
    // if (loading || !data) return <div>Loading products...</div>;

    const nextPage = data?.nextPage // Make sure the API response has pagination data if needed.

    return (
        <Layout shop={shop}>
            <Head>
                <title>{`Search Results for "${query}" | ${shop?.name}`}</title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content={`https://${shop?.shop_domain}/search`}
                />
                <link
                    rel="canonical"
                    href={`https://${shop?.shop_domain}/search`}
                />
                <meta
                    name="description"
                    content={
                        shop?.meta_description ||
                        'Discover the best products on this BuyTiq store, shop now for great deals!'
                    }
                />
                <meta
                    property="og:description"
                    content={
                        shop?.meta_description ||
                        'Discover the best products on this BuyTiq store, shop now for great deals!'
                    }
                />
                <meta
                    property="og:title"
                    content={`${
                        shop?.meta_title || 'BuyTiq'
                    } - Your Shop on BuyTiq`}
                />
                <meta
                    property="og:image"
                    content={
                        `${baseUri}/${shop?.meta_image}` ||
                        '/assets/img/meta/1.jpg'
                    }
                />
                <meta
                    property="image"
                    content={
                        `${baseUri}/${shop?.meta_image}` ||
                        '/assets/img/meta/1.jpg'
                    }
                />
                <meta
                    name="keywords"
                    content={
                        shop?.meta_keyword ||
                        'online shopping, ecommerce, products, deals, sale, shop, BuyTiq, store'
                    }
                />
                <meta name="robots" content="index, follow" />
                <link
                    rel="icon"
                    type="image/png"
                    href={`${baseUri}/${shop?.fav_icon || shop?.logo}`}
                />
            </Head>
            <div className="dynamic-page">
                <section className="dynamic-category-wrapper">
                    <div className="container">
                        <div className="dynamic-header-menu">
                            <h1 className="dynamic-search-title">
                                Search Results for "{query}"
                            </h1>
                        </div>

                        <div className="product-content-category">
                            {loading ? (
                                <div className="row product-card-items">
                                    {[...Array(12)].map((_, index) => (
                                        <div
                                            className="col-xl-2 col-lg-4 col-md-4 col-6 mb-3"
                                            key={index}>
                                            <div className="skeleton-loader mb-3">
                                                <div className="skeleton-img"></div>
                                                <div className="skeleton-title"></div>
                                                <div className="skeleton-price"></div>
                                                <div className="skeleton-discount"></div>
                                                <div className="skeleton-stars">
                                                    {[...Array(5)].map(
                                                        (_, i) => (
                                                            <div
                                                                className="skeleton-star"
                                                                key={i}></div>
                                                        ),
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="row product-card-items">
                                    {data.length > 0 ? (
                                        data.map(product => (
                                            <div
                                                key={product.id}
                                                className="col-xl-2 col-lg-4 col-md-4 col-6 mb-3">
                                                <Product
                                                    product={product}
                                                    shop={shop}
                                                />
                                            </div>
                                        ))
                                    ) : (
                                        <div className="col-12">
                                            <div className="search-product-item-list">
                                                <h2>
                                                    <TbMoodSad2 />
                                                </h2>
                                                <h3>No products found</h3>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {!loading && nextPage && (
                                <div className="d-flex align-items-center justify-content-center mt-5">
                                    <button
                                        className="custom-btn-alt"
                                        onClick={() => fetchProducts(nextPage)}>
                                        See More
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </section>
            </div>
        </Layout>
    )
}

export default SearchPage
