// src/pages/templates/template1/home.js
import useSWR from 'swr'
import Layout from './Layout' // Adjust path as per your file structure
import { TbMoodSad2 } from 'react-icons/tb'
import Head from 'next/head'
const fetcher = url => fetch(url).then(res => res.json())
const CancellationPage = ({ shop }) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL

    const { data, error } = useSWR(
        shop?.id ? `${baseUri}/api/cancellation/${shop.id}` : null, // Fetch if shop.id is available
        fetcher,
        {
            revalidateOnFocus: false, // Don't re-fetch on focus
            refreshInterval: 10000, // Refresh every 10 seconds automatically
        },
    )

    if (error) {
        console.error('Error fetching term:', error)
        return <p>Error loading term.</p>
    }
    const cancellation = data?.data || []

    // Set dynamic meta tags based on return and cancellation policy data
    const metaTitle = `Return and Cancellation Policy - ${shop?.name}`
    const metaDescription = `Read ${shop?.name}'s Return and Cancellation Policy for information on how we handle returns, exchanges, and cancellations.`
    const metaKeywords = `${shop?.name}, return policy, cancellation policy, eCommerce return, online shopping, product return terms`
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
                    content={`https://${shop?.shop_domain}/cancellation`}
                />
                <link
                    rel="canonical"
                    href={`https://${shop?.shop_domain}/cancellation`}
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
                <section className="dynamic-setting-page">
                    <div className="container">
                        <div className="dynamic-setting-page-wrapper cpt-7 cpb-7">
                            {cancellation.length > 0 ? (
                                cancellation.map((cancellation, index) => (
                                    <div
                                        key={index}
                                        dangerouslySetInnerHTML={{
                                            __html: cancellation.cancellation.replace(
                                                /<p>|<\/p>|<br>/g,
                                                '',
                                            ),
                                        }}
                                    />
                                ))
                            ) : (
                                <div className="col-12">
                                    <div className="search-product-item-list">
                                        <h2>
                                            <TbMoodSad2 />
                                        </h2>
                                        <h3>
                                            No Return And Cancellation Policy
                                            available.
                                        </h3>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </section>
            </div>
        </Layout>
    )
}

export default CancellationPage
