// src/pages/templates/template1/home.js
import useSWR from 'swr'
import Layout from './Layout' // Adjust path as per your file structure
import Head from 'next/head'
import Link from 'next/link'

const UnderMaintenancePage = ({ shop }) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL

    const metaTitle = `${shop?.name} - About Us`
    const metaDescription = `Learn more about ${shop?.name}, its mission, values, and what sets it apart in the industry. Get in touch with us for more information.`
    const metaKeywords = `${shop?.name}, about us, eCommerce, online store, company mission, values`

    return (
        <div shop={shop}>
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
                    content={`https://${shop?.shop_domain}/404`}
                />
                <link
                    rel="canonical"
                    href={`https://${shop?.shop_domain}/404`}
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

            <div className="shop-under-maintenance-page">
                <div className="container">
                    <div className="shop-under-maintenance-wrapper">
                        <div className="shop-under-img">
                            <img
                                src="/assets/dynamic-images/under-img.svg"
                                alt=""
                            />
                        </div>
                        <div className="shop-under-maintenance-content">
                            <h1 className="shop-under-maintenance-title">
                                Site is under maintenance
                            </h1>
                            <p>
                                we're working hard to improve the user
                                experience. stay tuned!
                            </p>
                            <div>
                                <Link href={'/contact'}>
                                    <button className="custom-btn-alt">
                                        Contact Us
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UnderMaintenancePage
