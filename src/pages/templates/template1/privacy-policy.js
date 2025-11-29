// src/pages/templates/template1/home.js
import useSWR from 'swr'
import Layout from './Layout' // Adjust path as per your file structure
import Head from 'next/head'
import { TbMoodSad2 } from 'react-icons/tb'
const fetcher = url => fetch(url).then(res => res.json())
const PrivacyPolicyPage = ({ shop }) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL

    const { data, error } = useSWR(
        shop?.id ? `${baseUri}/api/privacy/${shop.id}` : null, // Fetch if shop.id is available
        fetcher,
        {
            revalidateOnFocus: false, // Don't re-fetch on focus
            refreshInterval: 10000, // Refresh every 10 seconds automatically
        },
    )

    if (error) {
        console.error('Error fetching Privacy:', error)
        return <p>Error loading Privacy.</p>
    }
    const privacy = data?.data || []

    // Set dynamic meta tags based on privacy policy data
    const metaTitle = `Privacy Policy - ${shop?.name}`
    const metaDescription = `Read ${shop?.name} Privacy Policy to understand how we collect, use, and protect your personal data.`
    const metaKeywords = `${shop?.name}, privacy policy, data protection, personal information, eCommerce privacy`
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
                    content={`https://${shop?.shop_domain}/privacy-policy`}
                />
                <link
                    rel="canonical"
                    href={`https://${shop?.shop_domain}/privacy-policy`}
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
                            {privacy.length > 0 ? (
                                privacy.map((priv, index) => (
                                    <div
                                        key={index}
                                        dangerouslySetInnerHTML={{
                                            __html: priv.privacy_policy.replace(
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
                                        <h3>No Privacy Policy Available.</h3>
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

export default PrivacyPolicyPage
