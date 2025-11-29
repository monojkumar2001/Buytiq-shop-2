import { useState, useEffect } from 'react'
import { FaHome } from 'react-icons/fa'
import Layout from './Layout'
import Link from 'next/link'
import Product from '@/components/template1/Product'
import useSWR from 'swr'
import { TbMoodSad2 } from 'react-icons/tb'
import Head from 'next/head'

const fetcher = url => fetch(url).then(res => res.json())

const Category = ({ shop, category_id, query }) => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [nextPage, setNextPage] = useState(null)
    const [categoryName, setCategoryName] = useState('')
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL

    // ✅ Fetch data from backend
    const { data, error } = useSWR(
        `${baseUri}/api/products/category/${category_id}?page=1${
            query?.sub ? `&sub=${query.sub}` : ''
        }`,
        fetcher,
        {
            revalidateOnFocus: false,
            dedupingInterval: 60000,
        },
    )

    // ✅ Handle fetched data
    useEffect(() => {
        if (data && data.status === 200) {
            const productList = data.data?.data || []
            setProducts(productList)
            setNextPage(data.data?.next_page_url)

            if (productList.length > 0) {
                const firstProduct = productList[0]
                setCategoryName(
                    firstProduct?.sub_category?.name ||
                        firstProduct?.category?.name ||
                        '',
                )
            }

            setLoading(false)
        }
    }, [data])

    // ✅ Infinite Scroll
    const handleScroll = () => {
        if (
            window.innerHeight + document.documentElement.scrollTop + 50 >=
                document.documentElement.offsetHeight &&
            nextPage &&
            !loading
        ) {
            setLoading(true)
            fetchProducts(nextPage)
        }
    }

    // ✅ Fetch next page data
    const fetchProducts = async url => {
        try {
            const res = await fetch(url)
            const newData = await res.json()
            const newProducts = newData.data?.data || []

            setProducts(prev => [...prev, ...newProducts])
            setNextPage(newData.data?.next_page_url)
            setLoading(false)
        } catch (error) {
            console.error('Error fetching products:', error)
            setLoading(false)
        }
    }

    useEffect(() => {
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [nextPage, loading])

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
                    content={`https://${shop?.shop_url}/category`}
                />
                <link
                    rel="canonical"
                    href={`https://${shop?.shop_url}/category`}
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
                        {products.length > 0 && (
                            <div className="dynamic-header-menu dynamic-category-header-menu">
                                <ul>
                                    <li>
                                        <Link href={`/`}>
                                            <div className="d-flex gap-2 align-items-center">
                                                <FaHome />
                                                <p>Home</p>
                                            </div>
                                        </Link>
                                        <span>/</span>
                                    </li>

                                    {/* ✅ Category breadcrumb */}

                                    <>
                                        <li>
                                            <Link
                                                href={`/category/${products[0]?.category_id}`}
                                                className="text-decoration-none text-dark">
                                                {products[0]?.category?.name}
                                            </Link>
                                        </li>

                                        {/* ✅ যদি subcategory থাকে তাহলে show করো */}
                                        {products[0]?.sub_category && (
                                            <>
                                                <span>/</span>
                                                <li>
                                                    {
                                                        products[0]
                                                            ?.sub_category?.name
                                                    }
                                                </li>
                                            </>
                                        )}
                                    </>
                                </ul>
                            </div>
                        )}
                        <div className="product-content-category">
                            <div className="row product-card-items">
                                {loading ? (
                                    [...Array(8)].map((_, i) => (
                                        <div
                                            key={i}
                                            className="col-lg-3 col-md-4 mb-4 col-6">
                                            <div className="skeleton-loader mb-3">
                                                <div className="skeleton-img"></div>
                                                <div className="skeleton-title"></div>
                                                <div className="skeleton-price"></div>
                                            </div>
                                        </div>
                                    ))
                                ) : products.length > 0 ? (
                                    products.map(product => (
                                        <div
                                            key={product.id}
                                            className="col-lg-3 col-md-4 col-6 mb-3">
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

                            {loading && (
                                <div className="d-flex align-items-center justify-content-center mt-5">
                                    <button className="custom-btn-alt" disabled>
                                        Loading...
                                    </button>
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

export default Category
