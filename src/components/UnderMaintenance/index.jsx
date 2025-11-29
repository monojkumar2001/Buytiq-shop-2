import React from 'react'
import Head from 'next/head'
import Link from 'next/link'
function index({ shop }) {

    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL

    const metaTitle = `${shop?.name} - 404 Page Not Found`
    const metaDescription = `Learn more about ${shop?.name}, its mission, values, and what sets it apart in the industry. Get in touch with us for more information.`
    const metaKeywords = `${shop?.name}, about us, eCommerce, online store, company mission, values`

    return (
        <div>
            {/* {shop && <h1>{shop.name}</h1>} */}
            <Head>
                <title>{metaTitle}</title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content={`/about`}
                />
                <link
                    rel="canonical"
                    href={`/about`}
                />
                <meta name="description" content={metaDescription} />
                <meta property="og:description" content={metaDescription} />
                <meta property="og:title" content={metaTitle} />
                <meta
                    property="og:image"
                    content={shop?.image || '/assets/img/meta/1.jpg'}
                />
                <meta
                    property="image"
                    content={shop?.image || '/assets/img/meta/1.jpg'}
                />
                <meta name="keywords" content={metaKeywords} />
                <meta name="robots" content="index, follow" />
                <link
                    rel="icon"
                    type="image/png"
                    href={`${baseUri}/${shop?.logo}`}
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

export default index