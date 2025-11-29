import React, { useEffect, useRef, useState } from 'react'
import { FaSearch } from 'react-icons/fa'
import { BsCart2 } from 'react-icons/bs'
import { IoArrowDownSharp, IoCloseSharp } from 'react-icons/io5'
import Link from 'next/link'
import { useTypewriter } from 'react-simple-typewriter'
import toast from 'react-hot-toast'
import Head from 'next/head'
import { useRouter } from 'next/router'
import { RiCustomerService2Line } from 'react-icons/ri'
import { TbMoodSad2 } from 'react-icons/tb'
import { MdKeyboardArrowRight } from 'react-icons/md'

const Header = ({ shop }) => {
    const [searchQuery, setSearchQuery] = useState('')
    const [placeholder, setPlaceholder] = useState('')

    const [showHeader, setShowHeader] = useState(true)
    const [lastScrollY, setLastScrollY] = useState(0)
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > lastScrollY && window.scrollY > 100) {
                // নিচে scroll করলে hide
                setShowHeader(false)
            } else {
                // উপরে scroll করলে show
                setShowHeader(true)
            }
            setLastScrollY(window.scrollY)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [lastScrollY])
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(true)
    const [cart, setCart] = useState([])
    const userId = shop?.user_id
    const [activeLanguage, setActiveLanguage] = useState('en')
    const router = useRouter()
    const isActive = href => {
        if (href === `/`) {
            return router.asPath === href
        }
        return router.asPath.startsWith(href)
    }
    const fetched = useRef(false)

    useEffect(() => {
        if (fetched.current) return
        if (!userId || !shop?.id) return

        fetched.current = true // ✅ একবারই fetch হবে

        const fetchCategories = async () => {
            try {
                const url = shop?.id
                    ? `${baseUri}/api/categories-with-subcategories/${userId}?shop_id=${shop.id}`
                    : `${baseUri}/api/categories-with-subcategories/${userId}`

                const res = await fetch(url)
                const data = await res.json()

                if (data.message) {
                    console.log(data.message)
                } else {
                    setCategories(data.data || data)
                }
            } catch (error) {
                console.error('Error fetching categories:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchCategories()
    }, [userId]) // ✅ শুধু userId রাখো

    // Log categories only when they change, not on every render
    useEffect(() => {
        if (typeof window !== 'undefined') {
            console.log('categories', categories)
        }
    }, [categories])

    // Function to load cart from Local Storage
    const loadCart = () => {
        const storedCart = JSON.parse(localStorage.getItem('cart')) || []
        setCart(storedCart)
    }

    // Load cart when component mounts & listen for updates
    useEffect(() => {
        loadCart()

        const handleCartUpdate = () => {
            loadCart()
        }

        // Listen for custom event "cartUpdated"
        window.addEventListener('cartUpdated', handleCartUpdate)
        // Listen for localStorage changes (for cross-tab updates)
        window.addEventListener('storage', handleCartUpdate)

        return () => {
            window.removeEventListener('cartUpdated', handleCartUpdate)
            window.removeEventListener('storage', handleCartUpdate)
        }
    }, [])

    // Remove item from cart
    const removeFromCart = key => {
        let updatedCart = cart.filter(item => item.key !== key)
        setCart(updatedCart)
        localStorage.setItem('cart', JSON.stringify(updatedCart))

        // Dispatch event to update all components instantly
        window.dispatchEvent(new Event('cartUpdated'))

        // Show alert
        toast.error('Product removed from cart.', {
            duration: 3000,
            position: 'top-right',
        })
    }

    // Calculate total items & total price
    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0)
    const totalPrice = cart
        .reduce((acc, item) => acc + Number(item.price) * item.quantity, 0)
        .toFixed(2)

    const handleSearchSubmit = e => {
        e.preventDefault()
        // Redirect to search page with the search query in the URL
        if (searchQuery) {
            router.push(`/search/${searchQuery}`)
        }
    }

    const [text] = useTypewriter({
        words: [
            'Search product ...',
            'Type something ...',
            'Find your item ...',
        ],
        loop: true,
        typeSpeed: 100,
        deleteSpeed: 60,
        delaySpeed: 1500,
    })

    useEffect(() => {
        window.googleTranslateElementInit = function () {
            new window.google.translate.TranslateElement(
                {
                    pageLanguage: 'en',
                    autoDisplay: false,
                },
                'google_translate_element',
            )
        }

        window.changeLanguage = function (lang) {
            const tryTranslate = () => {
                const select = document.querySelector('select.goog-te-combo')
                if (select) {
                    select.value = lang
                    select.dispatchEvent(new Event('change'))
                } else {
                    setTimeout(tryTranslate, 500)
                }
            }
            tryTranslate()
        }

        const script = document.createElement('script')
        script.src =
            '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'
        script.async = true
        document.body.appendChild(script)
    }, [])

    const switchLanguage = lang => {
        if (typeof window.changeLanguage === 'function') {
            window.changeLanguage(lang)
            setActiveLanguage(lang) // ✅ set active
        }
    }

    return (
        <>
            <Head>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
                            !function(f,b,e,v,n,t,s){
                                if(f.fbq)return;n=f.fbq=function(){
                                    n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                                n.queue=[];t=b.createElement(e);t.async=!0;
                                t.src=v;s=b.getElementsByTagName(e)[0];
                                s.parentNode.insertBefore(t,s)
                            }(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');
                            fbq('init', '${shop?.facebook_pixel_id}');  // Dynamic Pixel ID from shop data
                            fbq('track', 'PageView');
                        `,
                    }}
                />
            </Head>

            <header
                className={`header header-22 ${
                    showHeader ? 'header-visible' : 'header-hidden'
                }`}>
                <div className="header-middle">
                    <div className="container">
                        <div className="header-left">
                            <Link href={`/`}>
                                {shop?.logo ? (
                                    <img
                                        src={`${baseUri}/${shop.logo}`}
                                        alt="Logo"
                                        width={100}
                                    />
                                ) : (
                                    <h2 className="logo-name">{shop?.name}</h2>
                                )}
                            </Link>
                        </div>
                        <div className="header-center">
                            <div className="header-search header-search-extended header-search-visible header-search-no-round">
                                <button className="search-toggle" role="button">
                                    <FaSearch />
                                </button>
                                <form
                                    onSubmit={handleSearchSubmit}
                                    method="get">
                                    <div className="header-search-wrapper search-wrapper-wide">
                                        <input
                                            type="search"
                                            className="form-control"
                                            name="search"
                                            id="search"
                                            value={searchQuery}
                                            onChange={e =>
                                                setSearchQuery(e.target.value)
                                            }
                                            placeholder={text}
                                            required
                                        />
                                        <button
                                            className="search-btn"
                                            type="submit">
                                            <FaSearch />
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>

                        <div className="header-right">
                            {/* Wishlist */}
                            {/* <Link href="/wishlist">
                            <a className="wishlist-link">
                                <FaRegHeart />
                                <span className="wishlist-count">3</span>
                            </a>
                        </Link> */}
                            <div className="language-dropdown-btn">
                                <button
                                    className={`language-btn ${
                                        activeLanguage === 'bn' ? 'active' : ''
                                    }`}
                                    onClick={() => switchLanguage('bn')}>
                                    বাংলা
                                </button>
                                <button
                                    className={`language-btn ${
                                        activeLanguage === 'en' ? 'active' : ''
                                    }`}
                                    onClick={() => switchLanguage('en')}>
                                    English
                                </button>
                            </div>
                            <div
                                id="google_translate_element"
                                style={{ display: 'none' }}></div>
                            {/* Cart Section */}
                            <div className="dropdown cart-dropdown">
                                <div className="dropdown-toggles" role="button">
                                    <BsCart2 />
                                    <span className="cart-count">
                                        {cartCount}
                                    </span>
                                </div>

                                {/* Cart Dropdown Content */}
                                <div className="dropdown-menu dropdown-menu-right">
                                    {cart.length === 0 ? (
                                        <div className="cart-item-emtycont">
                                            <h5>
                                                <TbMoodSad2 />
                                            </h5>
                                            <h3>Your Cart List is Empty!</h3>
                                            <p>
                                                Sorry! your cart has no item to
                                                show. Please add some product to
                                                see here.
                                            </p>
                                            <Link href={`/products`}>
                                                <button className="custom-btn-alt">
                                                    Continue shopping
                                                </button>
                                            </Link>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="dropdown-cart-products">
                                                {cart.map((item, idx) => (
                                                    <div
                                                        className="product"
                                                        key={idx}>
                                                        <div className="product-cart-details">
                                                            <h4 className="product-title">
                                                                <Link href="#">
                                                                    <span>
                                                                        {
                                                                            item.name
                                                                        }{' '}
                                                                        (
                                                                        {
                                                                            item.size
                                                                        }
                                                                        ,{' '}
                                                                        {
                                                                            item.color
                                                                        }
                                                                        )
                                                                    </span>
                                                                </Link>
                                                            </h4>

                                                            <span className="cart-product-info">
                                                                <span className="cart-product-qty">
                                                                    {
                                                                        item.quantity
                                                                    }
                                                                </span>{' '}
                                                                x{' '}
                                                                {shop?.country ==
                                                                1
                                                                    ? '৳'
                                                                    : '$'}{' '}
                                                                {Number(
                                                                    item.price,
                                                                ).toFixed(2)}
                                                            </span>
                                                        </div>
                                                        <div className="product-image">
                                                            <img
                                                                src={item.image}
                                                                alt={item.name}
                                                            />
                                                        </div>

                                                        <button
                                                            className="btn-remove"
                                                            title="Remove Product"
                                                            onClick={() =>
                                                                removeFromCart(
                                                                    item.key,
                                                                )
                                                            }>
                                                            <IoCloseSharp />
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="dropdown-cart-total">
                                                <span>Total</span>
                                                <span className="cart-total-price">
                                                    {shop?.country == 1
                                                        ? '৳'
                                                        : '$'}{' '}
                                                    {totalPrice}
                                                </span>
                                            </div>

                                            <div className="dropdown-cart-action">
                                                <Link href={`/view-cart`}>
                                                    <span className="view-btn">
                                                        View Cart
                                                    </span>
                                                </Link>
                                                <Link href={`/checkout`}>
                                                    <span className="view-btn checkout-btn">
                                                        Checkout
                                                    </span>
                                                </Link>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Header Bottom (Categories & Navigation) */}
                <div className="wrap-container sticky-header">
                    <div className="header-bottom">
                        <div className="container">
                            <div className="header-left">
                                <div className="dropdown category-dropdown">
                                    <button
                                        className="dropdown-toggle"
                                        title="Browse Categories">
                                        Browse Categories
                                    </button>
                                    <div className="dropdown-menu">
                                        <nav className="side-nav">
                                            {categories.length === 0 ? (
                                                <div className="cart-item-emtycont py-4 px-3">
                                                    <h5>
                                                        <TbMoodSad2 />
                                                    </h5>
                                                    <h3>
                                                        Your Categories List is
                                                        Empty!
                                                    </h3>
                                                    <p>
                                                        Oops! It looks like you
                                                        haven’t added any items
                                                        yet. Browse our
                                                        categories and add
                                                        products to see them
                                                        listed here.
                                                    </p>
                                                </div>
                                            ) : (
                                                <ul className="menu-vertical">
                                                    {categories.map(
                                                        category => (
                                                            <li
                                                                key={
                                                                    category.id
                                                                }
                                                                className="megamenu-container">
                                                                <div className="d-flex megamenu-list-item align-items-center">
                                                                    <Link
                                                                        className="megamenu-lists-item"
                                                                        href={`/category/${category.id}`}>
                                                                        {
                                                                            category.name
                                                                        }
                                                                    </Link>

                                                                    {category.sub_categories &&
                                                                        category
                                                                            .sub_categories
                                                                            .length >
                                                                            0 && (
                                                                            <span>
                                                                                <MdKeyboardArrowRight />
                                                                            </span>
                                                                        )}
                                                                </div>
                                                                {category.sub_categories &&
                                                                    category
                                                                        .sub_categories
                                                                        .length >
                                                                        0 && (
                                                                        <ul className="sub-category-menu">
                                                                            {category.sub_categories.map(
                                                                                sub => (
                                                                                    <li
                                                                                        key={
                                                                                            sub.id
                                                                                        }>
                                                                                        <Link
                                                                                            href={`/category/${category.id}?sub=${sub.id}`}>
                                                                                            {
                                                                                                sub.name
                                                                                            }
                                                                                        </Link>
                                                                                    </li>
                                                                                ),
                                                                            )}
                                                                        </ul>
                                                                    )}
                                                            </li>
                                                        ),
                                                    )}
                                                </ul>
                                            )}
                                        </nav>
                                    </div>
                                </div>
                            </div>
                            <div className="header-center">
                                <nav className="main-nav">
                                    <ul className="menu">
                                        <li
                                            className={`megamenu-container ${
                                                isActive(`/`) ? 'active' : ''
                                            }`}>
                                            <Link href={`/`}>Home</Link>
                                        </li>
                                        <li
                                            className={`megamenu-container ${
                                                isActive(`/products`)
                                                    ? 'active'
                                                    : ''
                                            }`}>
                                            <Link href={`/products`}>
                                                Products
                                            </Link>
                                        </li>
                                        <li
                                            className={`megamenu-container ${
                                                isActive(`/about`)
                                                    ? 'active'
                                                    : ''
                                            }`}>
                                            <Link href={`/about`}>
                                                About Me
                                            </Link>
                                        </li>
                                        <li
                                            className={`megamenu-container ${
                                                isActive(`/blogs`)
                                                    ? 'active'
                                                    : ''
                                            }`}>
                                            <Link href={`/blogs`}>Blog</Link>
                                        </li>
                                        <li
                                            className={`megamenu-container ${
                                                isActive(`/contact`)
                                                    ? 'active'
                                                    : ''
                                            }`}>
                                            <Link href={`/contact`}>
                                                Contact Us
                                            </Link>
                                        </li>
                                    </ul>
                                </nav>
                            </div>
                            <div className="header-right">
                                <a
                                    href={`tel:${shop?.number}`}
                                    className="header-number">
                                    <span className="mobile-header-icon">
                                        <RiCustomerService2Line />
                                    </span>
                                    <span> {shop?.number}</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
        </>
    )
}

export default Header
