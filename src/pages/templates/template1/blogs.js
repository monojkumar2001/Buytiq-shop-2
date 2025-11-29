import Layout from './Layout'
import React, { useState, useEffect } from 'react'
import AutoSubmitVisitorData from '@/components/AutoSubmitVisitorData'
import Head from 'next/head'
import useSWR from 'swr'
const fetcher = url => fetch(url).then(res => res.json())
import Blog from '@/components/Blog/Blog'
import { TbMoodSad2 } from 'react-icons/tb'
import BlogSkeletonLoader from '@/components/BlogSkeletonLoader'
const BlogsPage = ({ shop }) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const userId = shop?.user_id
    // const [loading, setLoading] = useState(false)
    const fontUrl = typeof window !== 'undefined' ? window.location.href : ''
    const { data, error } = useSWR(
        shop?.id ? `${baseUri}/api/blogs` : null, // Fetch if shop.id is available
        fetcher,
    )

    if (error) {
        console.error('Error fetching Abouts:', error)
        return <p>Error loading about.</p>
    }
    const loading = !data && !error
    const blogs = data?.data?.data || []

    console.log('blogs', blogs)

    return (
        <Layout shop={shop}>
            <Head>
                <title>
                    {shop?.meta_title
                        ? `${shop?.meta_title} - Your Shop on BuyTiq`
                        : 'BuyTiq'}
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content={`https://${shop?.shop_domain}/blogs`}
                />
                <link
                    rel="canonical"
                    href={`https://${shop?.shop_domain}/blogs`}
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
            <AutoSubmitVisitorData user_id={userId} shop_id={shop?.id} />
            <div className="dynamic-page">
                <section className="blog-page">
                    <div className="container">
                        <div className="blog-page-header">
                            <h3>Our Latest Blogs</h3>
                        </div>
                        <div className="blog-wrapper">
                            {loading ? (
                                <div className="row product-card-items">
                                    {[...Array(9)].map((_, index) => (
                                        <div
                                            className="col-lg-4 col-md-6"
                                            key={index}>
                                            <div className="mb-3">
                                                <BlogSkeletonLoader
                                                    count={1}
                                                    height={300}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : blogs?.length > 0 ? (
                                <div className="row">
                                    {blogs.map((blog, id) => (
                                        <div
                                            className="col-lg-4 col-md-6"
                                            key={id}>
                                            <Blog shop={shop} blog={blog} />
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="search-product-item-list mt-5">
                                    <h2>
                                        <TbMoodSad2 />
                                    </h2>
                                    <h3>No Blogs Available.</h3>
                                </div>
                            )}
                        </div>
                    </div>
                </section>
            </div>
        </Layout>
    )
}

export default BlogsPage
