import { useState, useEffect } from 'react'
import { FaPlus } from 'react-icons/fa'
import Select from 'react-select'
import axios from 'axios'
import toast from 'react-hot-toast'
import { IoMdClose } from 'react-icons/io'
import LandingSelectDeliveryOption from './LandingSelectDeliveryOption'
import LandingSelectPaymentOption from './LandingSelectPaymentOption'
const LandingOrderModal = ({
    shop,
    baseUri,
    closeModal,
    onClose,
    product,
    selectedSize,
    selectedColor,
    selectedPrice,
}) => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [address, setAddress] = useState('')
    const [division, setDivision] = useState(null)
    const [district, setDistrict] = useState(null)
    const [upazila, setUpazila] = useState(null)
    const [divisions, setDivisions] = useState([])
    const [districts, setDistricts] = useState([])
    const [upazilas, setUpazilas] = useState([])
    const [deliveryCharge, setDeliveryCharge] = useState(
        shop?.default_delivery_charge,
    )
    const shopId = shop?.id
    const [couponApplied, setCouponApplied] = useState(false)
    const [cartItems, setCartItems] = useState([])
    const [couponInfo, setCouponInfo] = useState(null)
    const [showCouponInput, setShowCouponInput] = useState(false)

    const [payAmount, setPayAmount] = useState(0)
    const [promoCode, setPromoCode] = useState('')
    const [paymentMethod, setPaymentMethod] = useState(true)
    const [quantity, setQuantity] = useState(1)
    const [loading, setLoading] = useState(false) // Loading state for order submission
    const [error, setError] = useState('') // Error state for address validation
    const [couponError, setCouponError] = useState('')
    const [paymentInputs, setPaymentInputs] = useState({})
    const [arePaymentInputsValid, setArePaymentInputsValid] = useState(false)
    // Calculate total price based on quantity and selected price
    const totalPrice = selectedPrice * quantity
    const orderTotal = (
        totalPrice +
        totalPrice * (shop?.vat_tax / 100) +
        parseFloat(deliveryCharge || 0)
    ).toFixed(2)
    const [couponCode, setCouponCode] = useState('')
    const [discount, setDiscount] = useState(0)
    const [totalAfterDiscount, setTotalAfterDiscount] = useState(totalPrice)

    useEffect(() => {
        setTotalAfterDiscount(totalPrice - discount)
    }, [totalPrice, discount])

    // Set cartItems automatically
    useEffect(() => {
        if (product) {
            setCartItems([
                {
                    id: product.id,
                    product_id: product.id,
                    name: product.name,
                    price: selectedPrice,
                    quantity: quantity,
                    size: selectedSize,
                    color: selectedColor,
                },
            ])
        }
    }, [product, selectedSize, selectedColor, selectedPrice, quantity])
    // Check coupon availability
    useEffect(() => {
        async function checkCouponAvailability() {
            if (!shopId) return
            try {
                const res = await axios.get(
                    `${baseUri}/api/shops/${shopId}/coupon-check`,
                )
                setCouponInfo(res.data)
            } catch (err) {
                console.error('Error checking coupon:', err)
            }
        }
        checkCouponAvailability()
    }, [shopId, cartItems])

    useEffect(() => {
        if (!couponInfo || !couponInfo.ownerCouponExists) {
            setShowCouponInput(false)
            return
        }

        if (couponInfo.coupon_type === 'all_products') {
            setShowCouponInput(true)
        } else if (couponInfo.coupon_type === 'single_product') {
            const hasProduct = cartItems.some(
                item =>
                    couponInfo.product_ids.includes(item.id) ||
                    couponInfo.product_ids.includes(item.product_id),
            )
            setShowCouponInput(hasProduct)
        } else {
            setShowCouponInput(false)
        }
    }, [couponInfo, cartItems])
    const applyCoupon = async () => {
        if (!couponCode) {
            setError('Please enter a coupon code')
            return
        }

        try {
            setCouponError('')
            const res = await axios.post(`${baseUri}/api/apply-coupon`, {
                code: couponCode.toUpperCase(),
                order_total: parseFloat(orderTotal),
                shop_id: shop?.id,
                cart_items: cartItems.map(item => ({
                    product_id: item.id,
                    price: item.price,
                    quantity: item.quantity,
                })),
            })

            if (res.data.success) {
                setDiscount(res.data.discount)
                setTotalAfterDiscount(res.data.total_after_discount)
                setCouponApplied(true)
                toast.success('Coupon applied successfully!', {
                    duration: 3000,
                    position: 'top-right',
                })
            }
        } catch (err) {
            if (err.response?.data?.error) {
                setCouponError(err.response.data.error)
            } else {
                setCouponError('Something went wrong')
            }
        }
    }

    // Parse specific delivery charges from shop data
    const specificDeliveryCharges = shop?.specific_delivery_charges
        ? JSON.parse(shop?.specific_delivery_charges)
        : []

    useEffect(() => {
        const price = totalPrice
        const delivery = parseFloat(deliveryCharge) || 0
        const vat = shop?.vat_tax ? (price * shop.vat_tax) / 100 : 0
        const fullAmount = price + delivery + vat

        if (shop?.advance_type == 1) {
            setPayAmount(delivery)
        } else if (shop?.advance_type == 2) {
            setPayAmount(fullAmount)
        } else if (shop?.advance_type == 3) {
            const percent = shop?.advance_parcent || 0
            setPayAmount(fullAmount * (percent / 100))
        } else {
            setPayAmount(0)
        }
    }, [
        totalPrice,
        deliveryCharge,
        shop?.advance_type,
        shop?.vat_tax,
        shop?.advance_parcent,
    ])

    // Initial delivery charge setup based on shop settings and total price
    useEffect(() => {
        if (
            shop?.delivery_option == 0 &&
            shop?.free_delivery_amount <= totalPrice
        ) {
            setDeliveryCharge(0)
        } else if (shop?.delivery_option == 2) {
            setDeliveryCharge(0)
        }
        // If delivery_option is 1, initial delivery charge will be set in handleDistrictChange or fetchUpazilas
    }, [
        setDeliveryCharge,
        shop?.delivery_option,
        shop?.free_delivery_amount,
        totalPrice,
    ])

    // Fetch divisions from API on mount
    useEffect(() => {
        axios
            .get(`${baseUri}/api/divisions/${shop?.country}`)
            .then(response => {
                if (response.data.success) {
                    setDivisions(response.data.data)
                } else {
                    toast.error('Error fetching divisions.', {
                        duration: 4000,
                        position: 'top-right',
                    })
                }
            })
            .catch(error =>
                toast.error('Failed to fetch divisions.', {
                    duration: 4000,
                    position: 'top-right',
                }),
            )
    }, [baseUri, shop?.country])

    // Fetch districts when a division is selected
    useEffect(() => {
        if (division) {
            axios
                .get(`${baseUri}/api/districts?division=${division.value}`)
                .then(response => setDistricts(response.data))
                .catch(() =>
                    toast.error('Error fetching districts.', {
                        duration: 4000,
                        position: 'top-right',
                    }),
                )
        } else {
            setDistricts([])
            setDistrict(null)
            setUpazila(null)
            if (shop?.delivery_option == 1) {
                setDeliveryCharge(shop?.default_delivery_charge || 0)
            }
        }
    }, [
        division,
        baseUri,
        shop?.delivery_option,
        shop?.default_delivery_charge,
    ])

    // Fetch upazilas when a district is selected
    const fetchUpazilas = districtId => {
        axios
            .get(`${baseUri}/api/upazilas?district=${districtId}`)
            .then(response => setUpazilas(response.data))
            .catch(() =>
                toast.error('Error fetching upazilas.', {
                    duration: 4000,
                    position: 'top-right',
                }),
            )

        // Set delivery charge based on the district
        // const districtCharge = specificDeliveryCharges.find(
        //     charge => String(charge.area) === String(districtId),
        // )
        // Set delivery charge based on the district if delivery_option is 1
        if (shop?.delivery_option == 1) {
            const districtCharge = specificDeliveryCharges.find(
                charge => String(charge.area) === String(districtId),
            )
            setDeliveryCharge(
                districtCharge
                    ? districtCharge.charge
                    : shop?.default_delivery_charge,
            )
        }
    }

    // Handle district selection
    const handleDistrictChange = selectedOption => {
        setDistrict(selectedOption)
        if (selectedOption) {
            fetchUpazilas(selectedOption.value)
        } else {
            setUpazilas([])
            setUpazila(null)
            if (shop?.delivery_option == 1) {
                setDeliveryCharge(shop?.default_delivery_charge || 0)
            }
        }
    }

    function isValidBangladeshPhone(phone) {
        const cleaned = phone.replace(/\s+/g, '')
        const regex = /^(\+88)?01[0-9]{9}$/
        return regex.test(cleaned)
    }
    // Handle form submission
    const onSubmit = async e => {
        e.preventDefault()

        if (!name || !phone || !address || !division || !district || !upazila) {
            toast.error('All fields are required.', {
                duration: 4000,
                position: 'top-right',
            })
            return
        }

        // Payment validation for advance type
        if (shop?.advance_type != 0) {
            if (!paymentMethod) {
                toast.error('Please select a payment method.', {
                    duration: 4000,
                    position: 'top-right',
                })
                return
            }
            // If a payment method other than cash_on_delivery is selected, validate payment inputs
            if (paymentMethod) {
                if (!arePaymentInputsValid) {
                    toast.error('Please fill all required payment fields.', {
                        duration: 4000,
                        position: 'top-right',
                    })
                    return
                }
            }
        }
        if (paymentInputs[paymentMethod]?.payment_number) {
            const paymentNumber = paymentInputs[paymentMethod].payment_number
            if (isNaN(paymentNumber)) {
                toast.error('Payment number must be a number.', {
                    duration: 4000,
                    position: 'top-right',
                })
                return
            }
            if (!isValidBangladeshPhone(paymentNumber)) {
                toast.error(
                    'Payment number must be a valid Bangladeshi phone number.',
                    {
                        duration: 4000,
                        position: 'top-right',
                    },
                )
                return
            }
        }

        const orderData = {
            name,
            email,
            user_id: shop?.user_id,
            shop_id: shop?.id,
            phone,
            address,
            division: division?.label || '',
            district: district?.label || '',
            upazila: upazila?.label || '',
            promo_code: promoCode || null,
            coupon_code: couponCode || null, // input থেকে coupon code
            discount_price: parseFloat(discount) || 0, // discount amount
            total_after_discount:
                parseFloat(totalAfterDiscount) || parseFloat(orderTotal), // discount বাদে টোটাল
            total_price: totalPrice.toFixed(2),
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
            cart_items: [
                {
                    product_id: product.id,
                    product_name: product.name,
                    quantity: quantity,
                    price: selectedPrice,
                    size: selectedSize,
                    color: selectedColor,
                },
            ],
        }

        try {
            setLoading(true)

            const response = await axios.post(
                `${baseUri}/api/orders`,
                orderData,
                {
                    headers: { 'Content-Type': 'application/json' },
                },
            )

            if (response.status === 201) {
                toast.success('Order placed successfully!', {
                    duration: 4000,
                    position: 'top-right',
                })
                setLoading(false)
                closeModal()
            } else {
                toast.error('Failed to place order. Please try again.', {
                    duration: 4000,
                    position: 'top-right',
                })
            }
        } catch (error) {
            console.error('Order submission error:', error)
            toast.error('Something went wrong!', {
                duration: 4000,
                position: 'top-right',
            })
        }
    }

    return (
        <div className="order-modal">
            <div className="modal-content">
                <button className="order-close-btn" onClick={closeModal}>
                    <IoMdClose />
                </button>

                <form onSubmit={onSubmit}>
                    <div className="form-input-wrapper-model">
                        <div className="form-input-header">
                            <h2>Place Order</h2>
                        </div>

                        {/* Display product details at the top */}
                        <div className="product-summary">
                            <div className="product-model-item">
                                <img
                                    src={`${baseUri}/${product.images[0].image_path}`}
                                    alt={product.name}
                                    className="product-image"
                                />
                                <div className="product-item-details">
                                    <h3>{product.name}</h3>
                                    <p>
                                        Price: {shop?.country == 1 ? '৳' : '$'}{' '}
                                        {selectedPrice}
                                    </p>
                                    <div className="model-product-size-color">
                                        <p>Size: {selectedSize}</p>
                                        <p>Color: {selectedColor}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Quantity control */}
                            <div className="quantity-control">
                                <div className="quantity-controls dynamic-product-carts">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setQuantity(prev =>
                                                Math.max(prev - 1, 1),
                                            )
                                        }>
                                        -
                                    </button>
                                    <span>{quantity}</span>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setQuantity(prev => prev + 1)
                                        }>
                                        +
                                    </button>
                                </div>
                            </div>

                            {/* Display the calculated total price */}
                            <div className="model-total-price">
                                <p>
                                    {/* {(
                                        totalPrice +
                                        totalPrice * (shop?.vat_tax / 100) +
                                        parseFloat(deliveryCharge)
                                    ).toFixed(2)}{' '} */}
                                    {/* Format to two decimal places */}
                                    {shop?.country == 1 ? '৳' : '$'}{' '}
                                    {totalPrice.toFixed(2)}
                                </p>
                            </div>
                        </div>
                        <div className="form-input-body">
                            <div className="row">
                                <div className="col-md-4">
                                    <div className="form-input-item">
                                        <label htmlFor="name">
                                            Full Name
                                            <span className="text-danger">
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            placeholder="Enter Full Name*"
                                            value={name}
                                            onChange={e =>
                                                setName(e.target.value)
                                            }
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="form-input-item">
                                        <label htmlFor="name">
                                            Phone Number{' '}
                                            <span className="text-danger">
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            placeholder="+8801XXXXXXXXX"
                                            value={phone}
                                            onChange={e =>
                                                setPhone(e.target.value)
                                            }
                                            required
                                        />
                                        {phone.length > 11 &&
                                            !isValidBangladeshPhone(phone) && (
                                                <p className="phone-number-text">
                                                    Please enter a valid phone
                                                    number.
                                                </p>
                                            )}
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="form-input-item">
                                        <label htmlFor="email">
                                            Email (optional)
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            placeholder="Enter email"
                                            value={email}
                                            onChange={e =>
                                                setEmail(e.target.value)
                                            }
                                        />
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="form-input-item">
                                        <label>
                                            Division{' '}
                                            <span className="text-danger">
                                                *
                                            </span>
                                        </label>
                                        <Select
                                            classNamePrefix="custom-select"
                                            aria-label="Select Division"
                                            options={divisions.map(
                                                divisionItem => ({
                                                    value: divisionItem.id,
                                                    label: divisionItem.name,
                                                }),
                                            )}
                                            value={division}
                                            onChange={selectedOption =>
                                                setDivision(selectedOption)
                                            }
                                            placeholder="Select Division"
                                            isClearable={true}
                                        />
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="form-input-item">
                                        <label>
                                            City{' '}
                                            <span className="text-danger">
                                                *
                                            </span>
                                        </label>
                                        <Select
                                            classNamePrefix="custom-select"
                                            aria-label="Select City"
                                            options={districts.map(
                                                districtItem => ({
                                                    value: districtItem.id,
                                                    label: districtItem.name,
                                                }),
                                            )}
                                            value={district}
                                            onChange={handleDistrictChange}
                                            placeholder="Select City"
                                            isClearable={true}
                                        />
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="form-input-item">
                                        <label>
                                            Area{' '}
                                            <span className="text-danger">
                                                *
                                            </span>
                                        </label>
                                        <Select
                                            classNamePrefix="custom-select"
                                            aria-label="Select Area"
                                            options={upazilas.map(
                                                upazilaItem => ({
                                                    value: upazilaItem.id,
                                                    label: upazilaItem.name,
                                                }),
                                            )}
                                            value={upazila}
                                            onChange={selectedOption =>
                                                setUpazila(selectedOption)
                                            }
                                            placeholder="Select Area"
                                            isClearable={true}
                                        />
                                    </div>
                                </div>
                                <div className="col-md-12">
                                    <div className="form-input-item">
                                        <label
                                            htmlFor="address"
                                            className="mb-2">
                                            Full Address (Area, Road No, House){' '}
                                            <span className="text-danger">
                                                *
                                            </span>
                                        </label>
                                        <textarea
                                            name="address"
                                            id="address"
                                            placeholder="Address must be at least 10 characters long"
                                            cols="30"
                                            rows="2"
                                            value={address}
                                            onChange={e => {
                                                setAddress(e.target.value)
                                                if (
                                                    e.target.value.length < 10
                                                ) {
                                                    setError(
                                                        'Address must be at least 10 characters long',
                                                    )
                                                } else {
                                                    setError('')
                                                }
                                            }}></textarea>
                                        {error && (
                                            <p className="phone-number-text">
                                                {error}
                                            </p>
                                        )}
                                    </div>
                                </div>
                                {shop?.delivery_option == 0 && (
                                    <LandingSelectDeliveryOption
                                        setDeliveryCharge={setDeliveryCharge}
                                        shop={shop}
                                    />
                                )}
                                {shop?.advance_type != 0 && (
                                    <LandingSelectPaymentOption
                                        paymentInputs={paymentInputs}
                                        setPaymentInputs={setPaymentInputs}
                                        paymentMethod={paymentMethod}
                                        setPaymentMethod={setPaymentMethod}
                                        setArePaymentInputsValid={
                                            setArePaymentInputsValid
                                        }
                                        deliveryCharge={deliveryCharge}
                                        shop={shop}
                                        totalPrice={totalPrice}
                                        baseUri={baseUri}
                                        payAmount={payAmount}
                                    />
                                )}

                                {/* <div className="col-md-12">
                                    <div className="form-input-item">
                                        <label htmlFor="payment-method">
                                            Payment method
                                        </label>
                                        <label className="d-flex align-items-center gap-2">
                                            <input
                                                type="checkbox"
                                                className="toggle-checkbox"
                                                checked={paymentMethod}
                                                onChange={() =>
                                                    setPaymentMethod(
                                                        !paymentMethod,
                                                    )
                                                }
                                            />
                                            <span className="toggle"></span>
                                            <span className="status-label">
                                                [Cash On Delivery]
                                            </span>
                                        </label>

                                        {shop.payment_message && (
                                            <p>{shop.payment_message}</p>
                                        )}
                                    </div>
                                </div> */}

                                <div className="col-md-12">
                                    <div className="checkout-payment  mb-3">
                                        <ul>
                                            {/* Subtotal */}
                                            <li>
                                                <span>Sub Total</span>
                                                <span>
                                                    {shop?.country == 1
                                                        ? '৳'
                                                        : '$'}{' '}
                                                    {totalPrice.toFixed(2)}
                                                </span>
                                            </li>

                                            {/* VAT Calculation */}
                                            <li>
                                                <span>
                                                    VAT / TAX ({shop?.vat_tax}%)
                                                </span>
                                                <span>
                                                    {shop?.country == 1
                                                        ? '৳'
                                                        : '$'}{' '}
                                                    {(
                                                        totalPrice *
                                                        (shop?.vat_tax / 100)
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

                                            {/* Total Calculation (Subtotal + VAT + Delivery Charge) */}
                                            <li>
                                                <span>Total</span>
                                                <span>
                                                    {shop?.country == 1
                                                        ? '৳'
                                                        : '$'}{' '}
                                                    {(
                                                        totalPrice +
                                                        totalPrice *
                                                            (shop?.vat_tax /
                                                                100) +
                                                        parseFloat(
                                                            deliveryCharge,
                                                        )
                                                    ).toFixed(2)}
                                                </span>
                                            </li>
                                            {discount > 0 && (
                                                <>
                                                    <li>
                                                        <span>Discount</span>
                                                        <span>
                                                            {shop?.country == 1
                                                                ? '৳'
                                                                : '$'}{' '}
                                                            {parseFloat(
                                                                discount,
                                                            ).toFixed(2)}
                                                        </span>
                                                    </li>

                                                    <li>
                                                        <span>
                                                            Total After Discount
                                                        </span>
                                                        <span>
                                                            {shop?.country == 1
                                                                ? '৳'
                                                                : '$'}{' '}
                                                            {(
                                                                parseFloat(
                                                                    totalAfterDiscount,
                                                                ) +
                                                                parseFloat(
                                                                    deliveryCharge,
                                                                )
                                                            ).toFixed(2)}
                                                        </span>
                                                    </li>
                                                </>
                                            )}
                                        </ul>
                                        {showCouponInput && (
                                            <div className="coupon-select-wrapper">
                                                <div className="coupon-code-item">
                                                    <span>
                                                        Do you have any coupon
                                                        code?
                                                    </span>
                                                </div>
                                                <div className="coupon-code-content">
                                                    <div className="coupon-input-select pb-2">
                                                        <input
                                                            type="text"
                                                            value={couponCode}
                                                            onChange={e =>
                                                                setCouponCode(
                                                                    e.target
                                                                        .value,
                                                                )
                                                            }
                                                            placeholder="Enter coupon code"
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={
                                                                applyCoupon
                                                            }
                                                            disabled={
                                                                couponApplied
                                                            }
                                                            className="custom-btn-alt">
                                                            {couponApplied
                                                                ? 'Applied'
                                                                : 'Apply'}
                                                        </button>
                                                    </div>
                                                    {couponError && (
                                                        <p
                                                            style={{
                                                                color: 'red',
                                                                fontSize:
                                                                    '14px',
                                                            }}>
                                                            {couponError}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                {/* Submit Button */}
                                <div className="col-md-12">
                                    <button
                                        type="submit"
                                        className="custom-btn-alt w-100"
                                        disabled={loading}>
                                        {loading
                                            ? 'Placing Order...'
                                            : 'Confirm Order'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default LandingOrderModal
