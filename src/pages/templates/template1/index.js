import Layout from './Layout'
import React, { useState, useEffect } from 'react'
import AutoSubmitVisitorData from '@/components/AutoSubmitVisitorData'

import Banner from '@/components/template1/Home/Banner'
import TopSelling from '@/components/template1/Home/TopSelling'
import Categories from '@/components/template1/Home/Categories'
import CustomerSupport from '@/components/template1/Home/CustomerSupport'
import NewArrivals from '@/components/template1/Home/NewArrivals'
import TodaySell from '@/components/template1/Home/TodaySell'
import NewArrivalBanner from '@/components/template1/Home/NewArrivalBanner'
import OfferProduct from '@/components/template1/Home/OfferProduct'
import HotDeal from '@/components/template1/Home/HotDeal'
import FlashDeal from '@/components/template1/Home/FlashDeal'
import TopRated from '@/components/template1/Home/TopRated'
import Head from 'next/head'
const HomePage = ({ shop }) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const userId = shop?.user_id
    const [loading, setLoading] = useState(false)
    const fontUrl = typeof window !== 'undefined' ? window.location.href : ''

    // Get section order from shop settings
    const getSectionOrder = () => {
        if (shop?.section_order) {
            try {
                return typeof shop.section_order === 'string'
                    ? JSON.parse(shop.section_order)
                    : shop.section_order
            } catch (e) {
                console.error('Error parsing section_order:', e)
            }
        }
        // Default order if not set
        return [
            'slider',
            'top_category',
            'today_sell',
            'new_arrival',
            'new_arrival_banner',
            'top_selling',
            'offer_product',
            'hot_deal',
            'flash_deal',
            'top_rated',
            'customer_benefit',
        ]
    }

    const sectionOrder = getSectionOrder()

    // Component mapping
    const sectionComponents = {
        slider: shop?.slider == 1 && (
            <Banner
                key="slider"
                shop={shop}
                baseUri={baseUri}
                setLoading={setLoading}
            />
        ),
        top_category: shop?.top_category == 1 && (
            <Categories key="top_category" shop={shop} baseUri={baseUri} />
        ),
        today_sell: shop?.today_sell == 1 && (
            <TodaySell key="today_sell" shop={shop} baseUri={baseUri} />
        ),
        new_arrival: shop?.new_arrival == 1 && (
            <NewArrivals key="new_arrival" shop={shop} baseUri={baseUri} />
        ),
        new_arrival_banner: shop?.new_arrival_banner == 1 && (
            <NewArrivalBanner
                key="new_arrival_banner"
                shop={shop}
                baseUri={baseUri}
                setLoading={setLoading}
            />
        ),
        top_selling: shop?.top_selling == 1 && (
            <TopSelling key="top_selling" shop={shop} baseUri={baseUri} />
        ),
        offer_product: shop?.offer_product == 1 && (
            <OfferProduct key="offer_product" shop={shop} baseUri={baseUri} />
        ),
        hot_deal: shop?.hot_deal == 1 && (
            <HotDeal key="hot_deal" shop={shop} baseUri={baseUri} />
        ),
        flash_deal: shop?.flash_deal == 1 && (
            <FlashDeal key="flash_deal" shop={shop} baseUri={baseUri} />
        ),
        top_rated: shop?.top_rated == 1 && (
            <TopRated key="top_rated" shop={shop} baseUri={baseUri} />
        ),
        customer_benefit: shop?.customer_benefit == 1 && (
            <CustomerSupport
                key="customer_benefit"
                shop={shop}
                setLoading={setLoading}
                baseUri={baseUri}
            />
        ),
    }

    console.log('shop', shop)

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
                {/* Render sections dynamically based on order */}
                {sectionOrder
                    .map(sectionKey => sectionComponents[sectionKey])
                    .filter(Boolean)}
            </div>
        </Layout>
    )
}

export default HomePage
