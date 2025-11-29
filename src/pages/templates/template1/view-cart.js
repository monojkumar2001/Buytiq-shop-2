import { useState, useEffect } from 'react'
import Layout from './Layout' // Adjust path as per your file structure
import { FaPlus, FaMinus, FaTrash } from 'react-icons/fa6'
import Link from 'next/link'
import toast from 'react-hot-toast'
import Head from 'next/head'

const ViewCartPage = ({ shop }) => {
    const [cart, setCart] = useState([]) // cart data state
    const userId = shop?.user_id
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const [quantities, setQuantities] = useState({}) // Manage product quantities

    // Set default delivery charge if not available
    const [deliveryCharge, setDeliveryCharge] = useState(
        shop?.default_delivery_charge || 0, // Default to 0 if not available
    )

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

    // ✅ Update Only Selected Product Variant Quantity
    const updateQuantity = (key, amount) => {
        setCart(prev => {
            const updatedCart = prev.map(product =>
                product.key === key
                    ? {
                          ...product,
                          quantity: Math.max(1, product.quantity + amount),
                      }
                    : product,
            )
            localStorage.setItem('cart', JSON.stringify(updatedCart))
            window.dispatchEvent(new Event('cartUpdated')) // Notify header & all pages
            // Show alert
            toast.success('Product Quantity updated.', {
                duration: 4000,
                position: 'top-right',
            })
            return updatedCart
        })
    }

    // ✅ Remove Only Selected Product Variant
    const removeFromCart = key => {
        const updatedCart = cart.filter(item => item.key !== key) // Use key instead of id
        setCart(updatedCart)
        localStorage.setItem('cart', JSON.stringify(updatedCart))
        window.dispatchEvent(new Event('cartUpdated')) // Notify header & all pages
        // Show alert
        toast.error('Product removed from cart.', {
            duration: 4000,
            position: 'top-right',
        })
    }

    // Calculate total items & total price
    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0)
    const totalPrice = cart
        .reduce((acc, item) => acc + Number(item.price) * item.quantity, 0)
        .toFixed(2)

    // Dynamic meta tags for SEO
    const metaTitle = `${shop?.name} - View Cart | BuyTiq`
    const metaDescription = `Review your cart at ${shop?.name}. Adjust quantities, remove products, and proceed to checkout. Enjoy great deals and fast delivery.`
    const metaKeywords = `view cart, ${shop?.name} cart, checkout, cart items, online store, add to cart`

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
                    content={`https://${shop?.shop_domain}/view-cart`}
                />
                <link
                    rel="canonical"
                    href={`https://${shop?.shop_domain}/view-cart`}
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
                <div className="view-cart-page pt-5 pb-5">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-9 form-input-wrapper-mobile">
                                <div className="form-input-wrapper form-input-wrapper-mobile">
                                    <div className="form-input-header">
                                        <h2>View Cart List</h2>
                                    </div>
                                    <div className="form-input-body">
                                        {cart.length > 0 ? (
                                            <table className="table view-cart-table table-cart table-mobile">
                                                <thead>
                                                    <tr>
                                                        <th>Product</th>
                                                        <th>Price</th>
                                                        <th>Quantity</th>
                                                        <th>Total</th>
                                                        <th></th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {cart.map(product => (
                                                        <tr key={product.key}>
                                                            <td className="product-col">
                                                                <Link href="/">
                                                                    <div className="product-view-item">
                                                                        <div className="view-product-img">
                                                                            <img
                                                                                src={
                                                                                    product.image
                                                                                }
                                                                                alt={
                                                                                    product.name
                                                                                }
                                                                            />
                                                                        </div>
                                                                        <h3 className="product-title">
                                                                            {product
                                                                                .name
                                                                                .length >
                                                                            30
                                                                                ? product.name.slice(
                                                                                      0,
                                                                                      30,
                                                                                  ) +
                                                                                  '...'
                                                                                : product.name}
                                                                        </h3>
                                                                    </div>
                                                                </Link>
                                                            </td>
                                                            <td className="price-col">
                                                                {shop.country ==
                                                                1
                                                                    ? '৳'
                                                                    : '$'}{' '}
                                                                {product.price.toFixed(
                                                                    2,
                                                                )}
                                                            </td>
                                                            <td className="quantity-col">
                                                                <div className="cart-product-quantity">
                                                                    <div className="input-group-prepend">
                                                                        <button
                                                                            type="button"
                                                                            onClick={() =>
                                                                                updateQuantity(
                                                                                    product.key,
                                                                                    -1,
                                                                                )
                                                                            }>
                                                                            <FaMinus />
                                                                        </button>
                                                                    </div>
                                                                    <p>
                                                                        {
                                                                            product.quantity
                                                                        }
                                                                    </p>
                                                                    <div className="input-group-prepend">
                                                                        <button
                                                                            type="button"
                                                                            onClick={() =>
                                                                                updateQuantity(
                                                                                    product.key,
                                                                                    1,
                                                                                )
                                                                            }>
                                                                            <FaPlus />
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="total-col">
                                                                {shop.country ==
                                                                1
                                                                    ? '৳'
                                                                    : '$'}{' '}
                                                                {(
                                                                    product.price *
                                                                    product.quantity
                                                                ).toFixed(2)}
                                                            </td>
                                                            <td className="remove-col">
                                                                <button
                                                                    className="btn-remove"
                                                                    onClick={() =>
                                                                        removeFromCart(
                                                                            product.key,
                                                                        )
                                                                    }>
                                                                    <FaTrash />
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        ) : (
                                            <p className="empty-cart-message">
                                                Your cart is empty.
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3">
                                <div className="form-input-wrapper">
                                    <div className="form-input-header">
                                        <h2>Cart Total</h2>
                                    </div>
                                    <div className="form-input-body">
                                        <div className="checkout-payment">
                                            <ul>
                                                {/* Subtotal */}
                                                <li>
                                                    <span>Sub Total</span>
                                                    <span>
                                                        {shop?.country == 1
                                                            ? '৳'
                                                            : '$'}{' '}
                                                        {totalPrice}
                                                    </span>
                                                </li>

                                                {/* VAT Calculation */}
                                                <li>
                                                    <span>
                                                        VAT / TAX (
                                                        {shop?.vat_tax}%)
                                                    </span>
                                                    <span>
                                                        {shop?.country == 1
                                                            ? '৳'
                                                            : '$'}{' '}
                                                        {(
                                                            totalPrice *
                                                            (shop?.vat_tax /
                                                                100)
                                                        ).toFixed(2)}
                                                    </span>
                                                </li>

                                                {/* Delivery Charge */}
                                                <li>
                                                    <span>Delivery charge</span>
                                                    <span>
                                                        {shop?.country == 1
                                                            ? '৳'
                                                            : '$'}{' '}
                                                        {deliveryCharge}
                                                    </span>
                                                </li>

                                                {/* Total Calculation */}
                                                <li>
                                                    <span>Total</span>
                                                    <span>
                                                        {shop?.country == 1
                                                            ? '৳'
                                                            : '$'}{' '}
                                                        {(
                                                            parseFloat(
                                                                totalPrice,
                                                            ) +
                                                            parseFloat(
                                                                totalPrice,
                                                            ) *
                                                                (shop?.vat_tax /
                                                                    100) +
                                                            parseFloat(
                                                                deliveryCharge,
                                                            )
                                                        ).toFixed(2)}
                                                    </span>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="mt-3">
                                            <Link href={`/checkout`}>
                                                <button className="custom-btn-alt w-100">
                                                    Proceed to checkout
                                                </button>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    )
}

export default ViewCartPage
