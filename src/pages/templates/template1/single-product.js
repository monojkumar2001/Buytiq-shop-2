import Layout from './Layout'
import ProductDetails from '@/components/template1/ProductView/ProductDetails'
import Reviews from '@/components/template1/Reviews'
import ProductDeliveryArea from '@/components/template1/ProductView/ProductDeliveryArea'
import { FaHome } from 'react-icons/fa'
import Link from 'next/link'
import useSWR from 'swr'
import { useState } from 'react'
import AutoSubmitVisitorData from '@/components/AutoSubmitVisitorData'
import Head from 'next/head'
import CategoryViewProduct from '@/components/template1/ProductView/CategoryViewProduct'
import RelatedProduct from '@/components/template1/ProductView/RelatedProduct'

// Fetch data from the API endpoint using SWR
const fetcher = url => fetch(url).then(res => res.json())

const SingleProductPage = ({ shop, product_slug }) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL

    // Use SWR to fetch the product data
    const { data, error } = useSWR(
        `${baseUri}/api/products/${product_slug}`,
        fetcher,
    )
    const fontUrl = typeof window !== 'undefined' ? window.location.href : ''
    const [activeTab, setActiveTab] = useState(1) // default active tab
    const [isDescExpanded, setIsDescExpanded] = useState(false)

    const handleTabClick = index => {
        setActiveTab(index)
    }
    // Show a loading state or error message if necessary
    if (error) return <div>Error loading product details</div>
    if (!data)
        return (
            <Layout shop={shop}>
                <AutoSubmitVisitorData
                    user_id={shop?.user_id}
                    shop_id={shop?.id}
                />
                <div className="dynamic-page">
                    <section>
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-9">
                                    <div className="dynamic-header-menu">
                                        <ul>
                                            <li>
                                                <Link href={`/`}>
                                                    <a className="d-flex  gap-2 align-items-center">
                                                        <FaHome />
                                                        <p>Home</p>
                                                    </a>
                                                </Link>
                                                <span>/</span>
                                            </li>
                                            <li>
                                                <span>Loading Category...</span>
                                                <span>/</span>
                                            </li>
                                            <li>
                                                <span>Loading Product...</span>
                                            </li>
                                        </ul>
                                    </div>

                                    <div className="product-skeleton-loader">
                                        <div className="row">
                                            <div className="col-md-6">
                                                <div className="skeleton-product-img"></div>
                                            </div>
                                            <div className="col-md-6">
                                                <div className="skeleton-product-title"></div>
                                                <div className="skeleton-product-price"></div>
                                                <div className="skeleton-product-discount"></div>
                                                <div className="skeleton-product-stars"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-3">
                                    <div className="related-product category-view-product">
                                        <div className="product-header d-flex align-items-center justify-content-between">
                                            <div className="product-head">
                                                <h2>Delivery Area</h2>
                                            </div>
                                        </div>

                                        <div className="related-product-list">
                                            {[...Array(8)].map((_, index) => (
                                                <div
                                                    className="skeleton"
                                                    key={index}></div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </Layout>
        )

    const product = data.data
    // Define dynamic meta tags
    const productCategory = product?.category?.name || 'Product Category'
    const productName = product?.name || 'Product Name'
    const shopName = shop?.name || 'Shop Name'
    const productDescription =
        product?.description || 'No description available'
    const productImage = product?.images?.[0]?.image_path
        ? `${product.images[0].image_path}`
        : '/assets/img/meta/1.jpg'

    return (
        <Layout shop={shop} hideWhatsApp={true}>
            <Head>
                <title>{`${shopName} - ${productName} | BuyTiq`}</title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content={`${fontUrl}`} />
                <link rel="canonical" href={`${fontUrl}`} />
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
                    content={`${baseUri}/${productImage}`}
                />
                <meta property="image" content={`${baseUri}/${productImage}`} />
                <meta
                    name="keywords"
                    content={`${productCategory}, ${shopName}, ${productName}, exclusive products, best deals, shop ${productCategory} online`}
                />
                <meta name="robots" content="index, follow" />
                <link
                    rel="icon"
                    type="image/png"
                    href={`${baseUri}/${shop?.fav_icon || shop?.logo}`}
                />
            </Head>
            <div className="dynamic-page">
                <section className="dynamic-category-wrapper single-product-wrapper">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-9">
                                <div className="dynamic-header-menu">
                                    <ul>
                                        <li>
                                            <Link href={`/`}>
                                                <a className="d-flex  gap-2 align-items-center">
                                                    <FaHome />
                                                    <p>Home</p>
                                                </a>
                                            </Link>
                                            <span>/</span>
                                        </li>

                                        <li>
                                            {/* Category link - safe fallback to id */}
                                            <Link
                                                href={`/category/${
                                                    product?.category?.id || ''
                                                }`}>
                                                <a>
                                                    {product?.category?.name ||
                                                        'No Category Available'}
                                                </a>
                                            </Link>
                                            <span>/</span>
                                        </li>

                                        {/* Subcategory link if exists */}
                                        {(product?.subCategory ||
                                            product?.sub_category) && (
                                            <li>
                                                {(() => {
                                                    const sub =
                                                        product?.subCategory ||
                                                        product?.sub_category
                                                    const subId =
                                                        sub?.id ||
                                                        product?.sub_category_id ||
                                                        ''
                                                    const subName =
                                                        sub?.name || sub || ''
                                                    const href = `/category/${
                                                        product?.category?.id ||
                                                        ''
                                                    }?sub=${subId}`
                                                    return (
                                                        <>
                                                            <Link href={href}>
                                                                <a>{subName}</a>
                                                            </Link>
                                                            <span>/</span>
                                                        </>
                                                    )
                                                })()}
                                            </li>
                                        )}
                                    </ul>

                                    {/* Always show product name as last breadcrumb */}
                                    <ul>
                                        <li>
                                            <p>{product?.name}</p>
                                        </li>
                                    </ul>
                                </div>
                                <ProductDetails
                                    product={product}
                                    shop={shop}
                                    baseUri={baseUri}
                                    reviews_count={data?.reviews_count}
                                    average_rating={data?.average_rating}
                                />
                            </div>
                            <div className="col-lg-3">
                                <ProductDeliveryArea
                                    shop={shop}
                                    baseUri={baseUri}
                                    product={product}
                                />
                                {/* <RelatedProduct
                                    shop={shop}
                                    category_id={product.category_id}
                                    product_id={product.id}
                                    baseUri={baseUri}
                                    reviews_count={data?.reviews_count}
                                    average_rating={data?.average_rating}
                                /> */}

                                {/* <CategoryViewProduct
                                    baseUri={baseUri}
                                    shop={shop}
                                /> */}
                            </div>
                        </div>
                        <div className="row ">
                            <div className="col-lg-9">
                                <div className="product-description-wrapper">
                                    <div className="product-des-header">
                                        <div
                                            className={`product-des-item ${
                                                activeTab === 1 ? 'active' : ''
                                            }`}
                                            onClick={() => handleTabClick(1)}>
                                            <h4>Description</h4>
                                        </div>
                                        <div
                                            className={`product-des-item ${
                                                activeTab === 2 ? 'active' : ''
                                            }`}
                                            onClick={() => handleTabClick(2)}>
                                            <h4>Additional Info</h4>
                                        </div>
                                        <div
                                            className={`product-des-item ${
                                                activeTab === 3 ? 'active' : ''
                                            }`}
                                            onClick={() => handleTabClick(3)}>
                                            <h4>Review</h4>
                                        </div>
                                    </div>

                                    <div className="product-des-content-wrapper">
                                        <div
                                            className={`${
                                                activeTab === 1 ? 'active' : ''
                                            } product-des-content product-main-des-content`}>
                                            <h4>Description</h4>

                                            <div
                                                className={`description-des-content ${
                                                    isDescExpanded
                                                        ? 'expanded'
                                                        : ''
                                                }`}>
                                                <div
                                                    dangerouslySetInnerHTML={{
                                                        __html:
                                                            product.description ||
                                                            'No description available',
                                                    }}></div>

                                                {/* Overlay blur effect */}
                                                {!isDescExpanded && (
                                                    <div className="description-overlay"></div>
                                                )}
                                            </div>

                                            <div className="readmore-btn">
                                                {!isDescExpanded ? (
                                                    <button
                                                        onClick={() =>
                                                            setIsDescExpanded(
                                                                true,
                                                            )
                                                        }>
                                                        Read More
                                                    </button>
                                                ) : (
                                                    <button
                                                        onClick={() =>
                                                            setIsDescExpanded(
                                                                false,
                                                            )
                                                        }>
                                                        Read Less
                                                    </button>
                                                )}
                                            </div>
                                        </div>

                                        <div
                                            className={`${
                                                activeTab === 2 ? 'active' : ''
                                            } product-des-content`}>
                                            <h4>Additional Information</h4>

                                            {/* Product Details Table */}
                                            <div className="table-responsive additional-table">
                                                <table className="table table-hover ">
                                                    <thead>
                                                        <tr>
                                                            <th scope="col">
                                                                Type
                                                            </th>
                                                            <th scope="col">
                                                                Info
                                                            </th>
                                                        </tr>
                                                    </thead>

                                                    <tbody>
                                                        {product.product_details &&
                                                        product.product_details
                                                            .length > 0 ? (
                                                            product.product_details.map(
                                                                (
                                                                    detail,
                                                                    index,
                                                                ) => (
                                                                    <tr
                                                                        key={
                                                                            index
                                                                        }>
                                                                        <td>
                                                                            <p>
                                                                                {
                                                                                    detail.detail_type
                                                                                }
                                                                            </p>
                                                                        </td>
                                                                        <td>
                                                                            <p>
                                                                                {
                                                                                    detail.detail_description
                                                                                }
                                                                            </p>
                                                                        </td>
                                                                    </tr>
                                                                ),
                                                            )
                                                        ) : (
                                                            <tr>
                                                                <td colSpan="2">
                                                                    <p>
                                                                        No
                                                                        additional
                                                                        information
                                                                        available
                                                                    </p>
                                                                </td>
                                                            </tr>
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                        <div
                                            className={`${
                                                activeTab === 3 ? 'active' : ''
                                            } product-des-content`}>
                                            <Reviews
                                                product_id={product.id}
                                                shop={shop}
                                                baseUri={baseUri}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <RelatedProduct
                            shop={shop}
                            product_id={product.id}
                            baseUri={baseUri}
                            relatedProducts={product?.related_products}
                            reviews_count={data?.reviews_count}
                            average_rating={data?.average_rating}
                        />
                    </div>
                </section>
            </div>
        </Layout>
    )
}

export default SingleProductPage
