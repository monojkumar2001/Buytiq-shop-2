import Layout from './Layout'
import { useState, useEffect } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import CartList from '@/components/template1/CartList'
import CheckoutForm from '@/components/template1/CheckoutForm'
import { useRouter } from 'next/router'
import Head from 'next/head'

const CheckOut = ({ shop }) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const userId = shop?.user_id
    const router = useRouter()
    // State for form data
    const [division, setDivision] = useState('')
    const [district, setDistrict] = useState('')
    const [upazila, setUpazila] = useState('')
    const [promoCode, setPromoCode] = useState('')
    // const [paymentMethod, setPaymentMethod] = useState(true)
    const baseFontUri =
        typeof window !== 'undefined' ? window.location.origin : ''
    const [couponApplied, setCouponApplied] = useState(false)

    const [paymentInputs, setPaymentInputs] = useState({})
    const [arePaymentInputsValid, setArePaymentInputsValid] = useState(false)
    const [paymentMethod, setPaymentMethod] = useState(null)

    // State for cart items (lifted from CartList)
    const [cartItems, setCartItems] = useState([])
    const [cartKey, setCartKey] = useState(0) // To force CartList to re-render
    const [loading, setLoading] = useState(false) // Loading state for order submission
    const [deliveryCharge, setDeliveryCharge] = useState(
        shop?.default_delivery_charge,
    )
    const totalPrice = cartItems.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0,
    )

    const orderTotal = (
        totalPrice +
        totalPrice * (shop?.vat_tax / 100) +
        parseFloat(deliveryCharge || 0)
    ).toFixed(2)

    const [couponCode, setCouponCode] = useState('')
    const [discount, setDiscount] = useState(0)
    const [totalAfterDiscount, setTotalAfterDiscount] = useState(totalPrice)
    const [payAmount, setPayAmount] = useState(0)
    const [error, setError] = useState('')

    useEffect(() => {
        setTotalAfterDiscount(totalPrice - discount)
    }, [totalPrice, discount])

    // Keep payAmount in sync with totalAfterDiscount
    // useEffect(() => {
    //     setPayAmount(
    //         parseFloat(parseFloat(totalAfterDiscount) + parseFloat(deliveryCharge || 0))
    //     )
    // }, [totalAfterDiscount, deliveryCharge])

    const applyCoupon = async () => {
        if (couponApplied) return
        try {
            setError('')
            const res = await axios.post(`${baseUri}/api/apply-coupon`, {
                code: couponCode,
                order_total: parseFloat(orderTotal),
                shop_id: shop?.id,
            })

            if (res.data.success) {
                setDiscount(res.data.discount)
                setTotalAfterDiscount(res.data.total_after_discount)
                setCouponApplied(true)
            }
        } catch (err) {
            if (err.response?.data?.error) {
                setError(err.response.data.error)
            } else {
                setError('Something went wrong')
            }
        }
    }

    // Load cart data when component mounts or updates
    useEffect(() => {
        const loadCart = () => {
            const storedCart = JSON.parse(localStorage.getItem('cart')) || []
            setCartItems(storedCart)
        }

        loadCart()
        window.addEventListener('cartUpdated', loadCart)
        window.addEventListener('storage', loadCart) // Cross-tab update

        return () => {
            window.removeEventListener('cartUpdated', loadCart)
            window.removeEventListener('storage', loadCart)
        }
    }, [])

    // Handle form submission
    const handleSubmit = async orderDetails => {
        if (
            !orderDetails.name ||
            !orderDetails.phone ||
            !orderDetails.address
        ) {
            toast.error('All fields are required!', {
                duration: 4000,
                position: 'top-right',
            })
            return
        }

        if (cartItems.length === 0) {
            toast.error('Your cart is empty!', {
                duration: 4000,
                position: 'top-right',
            })
            return
        }

        if (cartItems.length === 0) {
            toast.error('Your cart is empty!', {
                duration: 4000,
                position: 'top-right',
            })
            return
        }

        // Prepare order data for API submission
        const orderData = {
            name: orderDetails.name,
            user_id: shop?.user_id,
            shop_id: shop?.id,
            email: orderDetails.email,
            phone: orderDetails.phone,
            address: orderDetails.address,
            division: division?.label || '', // Convert to string
            district: district?.label || '', // Convert to string
            upazila: upazila?.label || '', // Convert to string
            promo_code: promoCode || null,

            coupon_code: couponCode || null, // input থেকে coupon code
            discount_price: parseFloat(discount) || 0, // discount amount
            total_after_discount:
                parseFloat(totalAfterDiscount) || parseFloat(orderTotal), // discount বাদে টোটাল

            // total_price: parseFloat(totalAfterDiscount),
            total_price: cartItems.reduce(
                (acc, item) => acc + item.price * item.quantity,
                0,
            ),
            payment_number: paymentInputs[paymentMethod]?.payment_number || '',
            payment_transation_id:
                paymentInputs[paymentMethod]?.payment_transaction_id || '',
            pay_amount: payAmount,
            order_type: shop?.advance_type || 'Cash on Delivery',

            delivery_charge: deliveryCharge,
            payment_method:
                paymentMethod == 1
                    ? 'BKash'
                    : paymentMethod == 2
                    ? 'Nagad'
                    : paymentMethod == 3
                    ? 'Rocket'
                    : 'Cash on Delivery',
            cart_items: cartItems.map(item => ({
                product_id: item.product_id || item.id,
                product_name: item.name,
                quantity: item.quantity,
                price: item.price,
                size: item.size || null,
                color: item.color || null,
            })),
        }

        try {
            setLoading(true)

            const response = await axios.post(
                `${baseUri}/api/orders`,
                orderData,
                {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                },
            )

            if (response.status === 201) {
                toast.success('Order placed successfully!', {
                    duration: 4000,
                    position: 'top-right',
                })

                localStorage.removeItem('cart') // Clear cart
                setCartItems([]) // Update state
                setCartKey(prevKey => prevKey + 1) // Trigger re-render
                router.push(`/`)
            } else {
                toast.error('Failed to place order. Please try again.', {
                    duration: 4000,
                    position: 'top-right',
                })
            }
        } catch (error) {
            console.error('Order submission error:', error)

            let errorMessage = 'Something went wrong!'
            if (error.response?.data?.error) {
                const errors = error.response.data.error
                errorMessage = Object.entries(errors)
                    .map(([key, messages]) => messages.join(', '))
                    .join(' | ')
            }

            toast.error(errorMessage, {
                duration: 4000,
                position: 'top-right',
            })
        } finally {
            setLoading(false)
        }
    }

    // Update Cart when cartUpdated event is fired
    useEffect(() => {
        const updateCart = () => setCartKey(prevKey => prevKey + 1)
        window.addEventListener('cartUpdated', updateCart)
        return () => window.removeEventListener('cartUpdated', updateCart)
    }, [])
    const metaTitle = `${shop?.name} - Checkout | BuyTiq`
    const metaDescription = `Checkout for your order at ${shop?.name}. Secure payment and fast shipping for all products from ${shop?.name}.`
    const metaKeywords = `checkout, ${shop?.name}, ${shop?.name} shopping, payment, fast delivery, online store checkout`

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
                    content={`https://${shop?.shop_domain}/checkout`}
                />
                <link
                    rel="canonical"
                    href={`https://${shop?.shop_domain}/checkout`}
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
                <section className="dynamic-checkout cpb-7">
                    <div className="container">
                        <div className="row dynamic-checkout-wrap">
                            <div className="col-lg-8">
                                <CheckoutForm
                                    shop={shop}
                                    baseUri={baseUri}
                                    division={division}
                                    setDivision={setDivision}
                                    district={district}
                                    setDistrict={setDistrict}
                                    upazila={upazila}
                                    setUpazila={setUpazila}
                                    promoCode={promoCode}
                                    setPromoCode={setPromoCode}
                                    handleSubmit={handleSubmit} // Pass submit handler
                                    cartItems={cartItems} // Pass cartItems to CheckoutForm
                                    loading={loading} // Pass loading state
                                    deliveryCharge={deliveryCharge}
                                    setDeliveryCharge={setDeliveryCharge}
                                    paymentMethod={paymentMethod}
                                    setPaymentMethod={setPaymentMethod}
                                    paymentInputs={paymentInputs}
                                    setPaymentInputs={setPaymentInputs}
                                    arePaymentInputsValid={
                                        arePaymentInputsValid
                                    }
                                    setArePaymentInputsValid={
                                        setArePaymentInputsValid
                                    }
                                    payAmount={payAmount}
                                    setPayAmount={setPayAmount}
                                    totalAfterDiscount={totalAfterDiscount}
                                    setTotalAfterDiscount={
                                        setTotalAfterDiscount
                                    }
                                />
                            </div>
                            <div className="col-lg-4 dynamic-checkout-right">
                                {/* Cart List Component */}
                                <CartList
                                    shop={shop}
                                    applyCoupon={applyCoupon}
                                    couponCode={couponCode}
                                    setCouponCode={setCouponCode}
                                    discount={discount}
                                    totalAfterDiscount={totalAfterDiscount}
                                    setTotalAfterDiscount={
                                        setTotalAfterDiscount
                                    }
                                    orderTotal={orderTotal}
                                    error={error}
                                    couponApplied={couponApplied}
                                    key={cartKey}
                                    deliveryCharge={deliveryCharge}
                                    setDeliveryCharge={setDeliveryCharge}
                                />
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </Layout>
    )
}

export default CheckOut
