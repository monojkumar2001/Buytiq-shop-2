import React, { useState, useEffect } from 'react'
import Layout from './Layout'
import Select from 'react-select'
import axios from 'axios'
import { useRouter } from 'next/router'
import Product from '@/components/template1/Product'
import SideCategory from '@/components/template1/SideCategory'
import SideBrand from '@/components/template1/SideBrand'
import SideSize from '@/components/template1/SideSize'
import SideColor from '@/components/template1/SideColor'
import PriceFilter from '@/components/template1/PriceFilter'
import Link from 'next/link'
import { FaHome } from 'react-icons/fa'
import SidebarMobile from '@/components/template1/Home/SidebarMobile'
import Head from 'next/head'
import { TbMoodSad2 } from 'react-icons/tb'

const Products = ({ shop }) => {
    const router = useRouter()
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const userId = shop?.user_id
    const shop_id = shop?.id

    const [collapsed, setCollapsed] = useState({
        category: true,
        size: true,
        color: true,
        price: true,
        brand: true,
    })
    const [selectedColor, setSelectedColor] = useState(() => {
        if (typeof window !== 'undefined' && shop_id) {
            const saved = localStorage.getItem(`products-colors-${shop_id}`)
            return saved ? JSON.parse(saved) : []
        }
        return []
    })
    const [selectedCategories, setSelectedCategories] = useState(() => {
        if (typeof window !== 'undefined' && shop_id) {
            const saved = localStorage.getItem(`products-categories-${shop_id}`)
            return saved ? JSON.parse(saved) : []
        }
        return []
    })
    const [selectedSubCategories, setSelectedSubCategories] = useState(() => {
        if (typeof window !== 'undefined' && shop_id) {
            const saved = localStorage.getItem(
                `products-subcategories-${shop_id}`,
            )
            return saved ? JSON.parse(saved) : []
        }
        return []
    })
    const [selectedSizes, setSelectedSizes] = useState(() => {
        if (typeof window !== 'undefined' && shop_id) {
            const saved = localStorage.getItem(`products-sizes-${shop_id}`)
            return saved ? JSON.parse(saved) : []
        }
        return []
    })
    const [selectedBrands, setSelectedBrands] = useState(() => {
        if (typeof window !== 'undefined' && shop_id) {
            const saved = localStorage.getItem(`products-brands-${shop_id}`)
            return saved ? JSON.parse(saved) : []
        }
        return []
    })
    const [products, setProducts] = useState([]) // ✅ no localStorage for products
    const [loading, setLoading] = useState(false)

    // restore only small data from localStorage
    const [page, setPage] = useState(() => {
        if (typeof window !== 'undefined' && shop_id) {
            return (
                parseInt(localStorage.getItem(`products-page-${shop_id}`)) || 1
            )
        }
        return 1
    })
    const [hasMore, setHasMore] = useState(true)
    const [values, setValues] = useState(() => {
        if (typeof window !== 'undefined' && shop_id) {
            const saved = localStorage.getItem(`products-values-${shop_id}`)
            return saved ? JSON.parse(saved) : [0, shop?.top_price || 0]
        }
        return [0, shop?.top_price || 0]
    })
    const [topPrice, setTopPrice] = useState(shop?.top_price || 0)
    const [totalProducts, setTotalProducts] = useState(0)
    const [sortBy, setSortBy] = useState(() => {
        if (typeof window !== 'undefined' && shop_id) {
            return localStorage.getItem(`products-sortBy-${shop_id}`) || ''
        }
        return ''
    })

    // reset pagination and list when filters change
    useEffect(() => {
        setPage(1)
        setProducts([])
        setHasMore(true)
    }, [
        selectedCategories,
        selectedSubCategories,
        selectedSizes,
        selectedColor,
        values,
        shop_id,
    ])

    // ✅ save only lightweight values
    useEffect(() => {
        if (typeof window !== 'undefined' && shop_id) {
            try {
                localStorage.setItem(`products-page-${shop_id}`, page)
                localStorage.setItem(
                    `products-hasMore-${shop_id}`,
                    JSON.stringify(hasMore),
                )
                localStorage.setItem(
                    `products-values-${shop_id}`,
                    JSON.stringify(values),
                )
                localStorage.setItem(`total-products-${shop_id}`, totalProducts)
                localStorage.setItem(`products-sortBy-${shop_id}`, sortBy)
                localStorage.setItem(
                    `products-categories-${shop_id}`,
                    JSON.stringify(selectedCategories),
                )
                localStorage.setItem(
                    `products-subcategories-${shop_id}`,
                    JSON.stringify(selectedSubCategories),
                )
                localStorage.setItem(
                    `products-sizes-${shop_id}`,
                    JSON.stringify(selectedSizes),
                )
                localStorage.setItem(
                    `products-brands-${shop_id}`,
                    JSON.stringify(selectedBrands),
                )
                localStorage.setItem(
                    `products-colors-${shop_id}`,
                    JSON.stringify(selectedColor),
                )
            } catch (e) {
                console.warn('LocalStorage quota exceeded, skipping cache.')
            }
        }
    }, [
        page,
        hasMore,
        values,
        totalProducts,
        sortBy,
        selectedCategories,
        selectedSubCategories,
        selectedSizes,
        selectedBrands,
        selectedColor,
        shop_id,
    ])

    // fetch products when filters/page/sort change
    useEffect(() => {
        if (shop_id) {
            fetchFilteredProducts()
        }
    }, [
        selectedCategories,
        selectedSubCategories,
        selectedSizes,
        selectedBrands,
        selectedColor,
        values,
        page,
        sortBy,
        shop_id,
    ])

    const fetchFilteredProducts = async () => {
        if (!shop_id) return
        setLoading(true)
        try {
            const params = {
                shop_id,
                min_price: values[0],
                max_price: values[1],
                page,
            }
            if (selectedCategories?.length)
                params.categories = selectedCategories
            if (selectedBrands?.length) params.brands = selectedBrands
            if (selectedSubCategories?.length)
                params.sub_categories = selectedSubCategories
            if (selectedSizes?.length) params.sizes = selectedSizes
            if (selectedColor?.length) params.color = selectedColor
            if (sortBy) params.sort_by = sortBy

            const response = await axios.get(
                `${baseUri}/api/products/with-filter`,
                { params },
            )

            const {
                products: resProducts,
                total_products,
                top_price,
            } = response.data
            if (typeof top_price !== 'undefined') {
                setTopPrice(Number(top_price) || 0)
                if ((values?.[1] || 0) === 0 && Number(top_price) > 0) {
                    setValues([0, Number(top_price)])
                }
            }
            setTotalProducts(total_products || 0)

            if (resProducts?.current_page === resProducts?.last_page) {
                setHasMore(false)
            }

            setProducts(prev =>
                page === 1 ? resProducts.data : [...prev, ...resProducts.data],
            )
        } catch (error) {
            console.error('Error fetching products:', error)
        } finally {
            setLoading(false)
        }
    }

    const toggleCollapse = section => {
        setCollapsed(prev => ({ ...prev, [section]: !prev[section] }))
    }

    const handleColorClick = colorId => {
        setSelectedColor(prev =>
            prev.includes(colorId)
                ? prev.filter(id => id !== colorId)
                : [...prev, colorId],
        )
    }

    const handleCheckboxChange = (type, value) => {
        if (type === 'category') {
            setSelectedCategories(prev =>
                prev.includes(value)
                    ? prev.filter(item => item !== value)
                    : [...prev, value],
            )
        } else if (type === 'sub_category') {
            setSelectedSubCategories(prev =>
                prev.includes(value)
                    ? prev.filter(item => item !== value)
                    : [...prev, value],
            )
        } else if (type === 'size') {
            setSelectedSizes(prev =>
                prev.includes(value)
                    ? prev.filter(item => item !== value)
                    : [...prev, value],
            )
        } else if (type === 'brand') {
            setSelectedBrands(prev =>
                prev.includes(value)
                    ? prev.filter(item => item !== value)
                    : [...prev, value],
            )
        }
    }

    const handleSortChange = selectedOption => {
        const sortValue = selectedOption ? selectedOption.value : ''
        setSortBy(sortValue)
        setPage(1)
        setProducts([])
        setHasMore(true)
    }

    const clearAllFilters = () => {
        setSelectedCategories([])
        setSelectedSizes([])
        setSelectedBrands([])
        setSelectedColor([])
        setSelectedSubCategories([])
        setValues([0, topPrice || shop?.top_price || 0])
        setSortBy('')
        setPage(1)
        setProducts([])
        setHasMore(true)

        // Clear localStorage filters
        if (typeof window !== 'undefined' && shop_id) {
            try {
                localStorage.removeItem(`products-categories-${shop_id}`)
                localStorage.removeItem(`products-subcategories-${shop_id}`)
                localStorage.removeItem(`products-sizes-${shop_id}`)
                localStorage.removeItem(`products-brands-${shop_id}`)
                localStorage.removeItem(`products-colors-${shop_id}`)
                localStorage.removeItem(`products-sortBy-${shop_id}`)
                localStorage.setItem(`products-page-${shop_id}`, '1')
                localStorage.setItem(
                    `products-values-${shop_id}`,
                    JSON.stringify([0, topPrice || shop?.top_price || 0]),
                )
            } catch (e) {
                console.warn('Error clearing localStorage filters')
            }
        }
    }

    const handleScroll = e => {
        const scrollPercentage =
            (e.target.scrollTop /
                (e.target.scrollHeight - e.target.clientHeight)) *
            100

        if (scrollPercentage >= 90 && !loading && hasMore) {
            setPage(prev => prev + 1)
        }
    }

    const [showProductShot, setShowProductShot] = useState(true)
    const [lastScrollY, setLastScrollY] = useState(0)
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > lastScrollY && window.scrollY > 100) {
                // নিচে scroll করলে hide
                setShowProductShot(false)
            } else {
                // উপরে scroll করলে show
                setShowProductShot(true)
            }
            setLastScrollY(window.scrollY)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [lastScrollY])

    const options = [
        { value: 'price-low-to-high', label: 'Low to High' },
        { value: 'price-high-to-low', label: 'High to Low' },
    ]

    return (
        <Layout shop={shop}>
            <Head>
                <title>
                    All Products{' '}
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
                    content={`https://${shop?.shop_domain}/products`}
                />
                <link
                    rel="canonical"
                    href={`https://${shop?.shop_domain}/products`}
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
                <div className="product-list">
                    <div className="container">
                        <div className="dynamic-header-menu">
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
                                <li>Products</li>
                            </ul>
                        </div>
                        <div className="row">
                            <div className="col-lg-3 mobile-filter-product">
                                <div className="mb-3 mt-2">
                                    <button
                                        className="custom-btn-alt custom-btn-outline w-100"
                                        onClick={clearAllFilters}>
                                        Clear All Filters
                                    </button>
                                </div>
                                {/* Sidebar */}
                                <SideCategory
                                    userId={userId}
                                    shopId={shop_id}
                                    collapsed={collapsed}
                                    loading={loading}
                                    setLoading={setLoading}
                                    baseUri={baseUri}
                                    selectedCategories={selectedCategories}
                                    selectedSubCategories={
                                        selectedSubCategories
                                    }
                                    handleCheckboxChange={handleCheckboxChange}
                                    toggleCollapse={toggleCollapse}
                                />
                                <SideBrand
                                    userId={userId}
                                    collapsed={collapsed}
                                    baseUri={baseUri}
                                    selectedBrands={selectedBrands}
                                    handleCheckboxChange={handleCheckboxChange}
                                    toggleCollapse={toggleCollapse}
                                />
                                <SideSize
                                    userId={userId}
                                    shopId={shop_id}
                                    collapsed={collapsed}
                                    loading={loading}
                                    setLoading={setLoading}
                                    baseUri={baseUri}
                                    selectedSizes={selectedSizes}
                                    handleCheckboxChange={handleCheckboxChange}
                                    toggleCollapse={toggleCollapse}
                                />
                                <SideColor
                                    userId={userId}
                                    shopId={shop_id}
                                    collapsed={collapsed}
                                    loading={loading}
                                    setLoading={setLoading}
                                    baseUri={baseUri}
                                    handleColorClick={handleColorClick}
                                    selectedColor={selectedColor}
                                    toggleCollapse={toggleCollapse}
                                />
                                <PriceFilter
                                    collapsed={collapsed}
                                    toggleCollapse={toggleCollapse}
                                    values={values}
                                    setValues={setValues}
                                    topPrice={topPrice}
                                />
                            </div>
                            <SidebarMobile
                                userId={userId}
                                baseUri={baseUri}
                                shopId={shop_id}
                                selectedCategories={selectedCategories}
                                selectedSubCategories={selectedSubCategories}
                                handleCheckboxChange={handleCheckboxChange}
                                selectedSizes={selectedSizes}
                                selectedBrands={selectedBrands}
                                selectedColor={selectedColor}
                                handleColorClick={handleColorClick}
                                values={values}
                                setValues={setValues}
                                clearAllFilters={clearAllFilters}
                            />
                            <div
                                className="col-lg-9 scroll-dev"
                                onScroll={handleScroll}>
                                <div className={` product-list-show`}>
                                    <div className="product-list-show-item">
                                        <p className="text-short-item">
                                            Total Products: {totalProducts}
                                        </p>
                                        <div className="short-by-product">
                                            <p>Sort By : </p>
                                            <Select
                                                classNamePrefix="custom-select"
                                                options={options}
                                                value={options.find(
                                                    option =>
                                                        option.value === sortBy,
                                                )}
                                                onChange={handleSortChange}
                                                placeholder="Default"
                                                isClearable={true}
                                            />
                                        </div>
                                    </div>
                                </div>
                                {loading ? (
                                    <div className="row product-card-items product-alls-items">
                                        {[...Array(12)].map((_, index) => (
                                            <div
                                                className="col-lg-3 col-md-4 mb-4 col-6"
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
                                                                    key={
                                                                        i
                                                                    }></div>
                                                            ),
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : products?.length > 0 ? (
                                    <div className="row product-card-items product-alls-items">
                                        {products.map(product => (
                                            <div
                                                className="col-lg-3 col-md-4 col-6"
                                                key={product.id}>
                                                <Product
                                                    product={product}
                                                    shop={shop}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="search-product-item-list mt-5">
                                        <h2>
                                            <TbMoodSad2 />
                                        </h2>
                                        <h3>No Products Available.</h3>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    )
}

export default Products
