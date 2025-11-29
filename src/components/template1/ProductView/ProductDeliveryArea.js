import React, { useEffect, useMemo, useState } from 'react'
import { CiLocationOn } from 'react-icons/ci'
import { PiWarningCircleLight } from 'react-icons/pi'
import { MdOutlineLocalShipping, MdOutlineUpdate } from 'react-icons/md'
import { TiTick } from 'react-icons/ti' // Add this import
import { FaSackDollar } from 'react-icons/fa6'
import g from 'react-faq-component'
import { BsCashStack } from 'react-icons/bs'
import { FiMapPin } from 'react-icons/fi'
import axios from 'axios'
import toast from 'react-hot-toast'
import { IoMdCheckboxOutline } from 'react-icons/io'
import Select from 'react-select'
import { RiArrowRightSLine } from 'react-icons/ri'
const ProductDeliveryArea = ({ shop, baseUri, product }) => {
    // helper: format currency value based on shop.country (1 => ৳, else $)
    const formatCurrency = (value, country) => {
        const num = Number(value) || 0
        if (country == 1) return `৳${num}`
        return `$${num}`
    }
    const [division, setDivision] = useState(null)
    const [district, setDistrict] = useState(null)
    const [upazila, setUpazila] = useState(null)
    const [divisions, setDivisions] = useState([])
    const [districts, setDistricts] = useState([])
    const [upazilas, setUpazilas] = useState([])
    const [searchDivision, setSearchDivision] = useState('')
    const [searchDistrict, setSearchDistrict] = useState('')
    const [searchUpazila, setSearchUpazila] = useState('')

    const [deliveryCharge, setDeliveryCharge] = useState(
        shop?.default_delivery_charge,
    )

    const specificDeliveryCharges = useMemo(() => {
        try {
            return shop?.specific_delivery_charges
                ? JSON.parse(shop.specific_delivery_charges)
                : []
        } catch (e) {
            return []
        }
    }, [shop?.specific_delivery_charges])

    const [isChangeOpen, setIsChangeOpen] = useState(false)
    const handleIsChangeOpen = () => {
        setIsChangeOpen(!isChangeOpen)
    }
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

        // Update delivery charge per shop settings
        const selectedDistrict = districts.find(
            d => String(d.id) === String(districtId),
        )
        const option = Number(shop?.delivery_option)
        if (option === 1) {
            const districtCharge = specificDeliveryCharges.find(
                charge => String(charge.area) === String(districtId),
            )
            setDeliveryCharge(
                districtCharge
                    ? districtCharge.charge
                    : shop?.default_delivery_charge,
            )
        } else if (option === 0) {
            const isInsideDhaka =
                selectedDistrict?.name?.toLowerCase().includes('dhaka') || false
            const inside = Number(shop?.inside_dhaka) || 0
            const outside = Number(shop?.outside_dhaka) || 0
            setDeliveryCharge(isInsideDhaka ? inside : outside)
        } else if (option === 2) {
            setDeliveryCharge(0)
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
    console.log('upazilas', upazilas)

    const styles = {
        container: {
            padding: '20px',
            backgroundColor: '#fff',
            borderRadius: '8px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            margin: '15px 0',
        },
        titleSection: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: '15px',
            borderBottom: '1px solid #eee',
        },
        title: {
            fontSize: '18px',
            fontWeight: '600',
            color: '#333',
        },
        areaItem: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '15px 0',
            borderBottom: '1px solid #f5f5f5',
            gap: '8px',
            position: 'relative',
        },
        areaName: {
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
        },
        icon: {
            fontSize: '24px',
            color: 'var(--primary-color)',
        },
        contentText: {
            display: 'flex',
            flexDirection: 'column',
        },
        heading: {
            fontSize: '16px',
            fontWeight: '500',
            lineHeight: '1.5',
            color: '#333',
        },
        paragraph: {
            fontSize: '14px',
            color: '#666',
            margin: '0',
        },
        button: {
            backgroundColor: 'transparent',
            color: 'var(--primary-color)',
            border: 'none',
            cursor: 'pointer',
            fontWeight: '600',
            fontSize: '15px',
        },
        freeTag: {
            color: 'var(--primary-color)',
            fontSize: '16px',
            fontWeight: '600',
        },
        // New styles for Return & Warranty section
        warrantySection: {
            marginTop: '15px',
        },
        sstitle: {
            fontSize: '16px',
            fontWeight: '600',
            color: '#333',
        },
        warrantyTitle: {
            marginBottom: '15px',
            paddingBottom: '15px',
            display: 'flex',
            justifyContent: 'space-between',
            borderBottom: '1px solid #eee',
            alignItems: 'center',
        },
        warrantyItem: {
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '20px',
        },
        checkIcon: {
            fontSize: '24px',
            display: 'inline-block',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--primary-color)',
        },
        warrantyText: {
            fontSize: '16px',
            color: '#333',
            fontWeight: '500',
        },
        subText: {
            fontSize: '13px',
            color: '#999',
            marginLeft: '5px',
        },

        // Add new styles for delivery badge
        deliveryBadge: {
            backgroundColor: 'rgba(33, 150, 243, 0.1)',
            color: '#2196F3',
            padding: '4px 8px',
            borderRadius: '4px',
            fontSize: '12px',
            display: 'inline-block',
            marginTop: '8px',
        },
        deliveryInfo: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            padding: '15px 0',
            borderBottom: '1px solid #f5f5f5',
        },
        timeRange: {
            color: '#999',
            fontSize: '13px',
            display: 'inline-block',
        },
    }
    const handleDivisionChange = selectedOption => {
        setDivision(selectedOption)
        if (selectedOption) {
            fetchDistricts(selectedOption.value)
        } else {
            setDistricts([])
            setDistrict(null)
            setUpazila(null)
            if (shop?.delivery_option == 1) {
                setDeliveryCharge(shop?.default_delivery_charge || 0)
            }
        }
    }

    const selectedAreaText = useMemo(() => {
        const parts = [division?.label, district?.label, upazila?.label].filter(
            Boolean,
        )
        return parts.length ? parts.join(', ') : 'Dhaka, Dhaka North, Banani'
    }, [division?.label, district?.label, upazila?.label])

    const effectiveDeliveryCharge = useMemo(() => {
        // Delivery option mapping:
        // 0 => Regular (inside/outside dhaka)
        // 1 => Specific (per-area charges)
        // 2 => Free delivery
        const option = Number(shop?.delivery_option)
        const productPrice = Number(product?.price) || 0
        const freeThreshold = Number(shop?.free_delivery_amount) || 0

        // If shop explicitly sets Free Delivery mode, always 0
        if (option === 2) return 0

        // If a free threshold is configured and product price meets it, delivery is free
        if (freeThreshold > 0 && productPrice >= freeThreshold) return 0

        // Specific delivery: prefer area-specific charge (upazila -> district), else default
        if (option === 1) {
            const areaId = upazila?.value || district?.value
            if (areaId) {
                const areaCharge = specificDeliveryCharges.find(
                    c => String(c.area) === String(areaId),
                )
                if (areaCharge && areaCharge.charge != null) {
                    return Number(areaCharge.charge)
                }
            }
            return Number(shop?.default_delivery_charge || 0)
        }

        // Regular delivery (inside/outside dhaka)
        // If a district is selected, use its name to decide inside/outside
        const selectedDistrict = districts.find(
            d => String(d.id) === String(district?.value),
        )
        const isInsideDhaka =
            selectedDistrict?.name?.toLowerCase().includes('dhaka') || false
        const inside = Number(shop?.inside_dhaka) || 0
        const outside = Number(shop?.outside_dhaka) || 0
        // If no district selected, fallback to shop default delivery charge
        if (!district) return Number(shop?.default_delivery_charge || 0)
        return isInsideDhaka ? inside : outside
    }, [
        shop?.delivery_option,
        shop?.free_delivery_amount,
        product?.price,
        deliveryCharge,
        specificDeliveryCharges,
        district,
        upazila,
        districts,
    ])

    const isFreeDelivery = useMemo(
        () => Number(effectiveDeliveryCharge) === 0,
        [effectiveDeliveryCharge],
    )

    return (
        <div style={styles.container}>
            <div style={styles.titleSection}>
                <h3 style={styles.title}>Delivery Area</h3>
                <span>
                    <PiWarningCircleLight style={styles.icon} />
                </span>
            </div>

            <div style={styles.areaItem}>
                <div style={styles.areaName}>
                    <div style={styles.icon}>
                        <FiMapPin />
                    </div>
                    <div style={styles.contentText}>
                        <h4 style={styles.heading}>{selectedAreaText}</h4>
                    </div>
                </div>
                <button style={styles.button} onClick={handleIsChangeOpen}>
                    CHANGE
                </button>
                {isChangeOpen && (
                    <div className="delivery-select-area-wrapper">
                        <div className="address-breadcrumb">
                            <span
                                onClick={() => {
                                    setDistrict(null)
                                    setUpazila(null)
                                }}
                                className={`breadcrumb-item ${
                                    !district ? 'active' : ''
                                }`}>
                                {division ? division.label : 'Select Division'}
                            </span>
                            {district && (
                                <>
                                    <span className="breadcrumb-separator">
                                        <RiArrowRightSLine />
                                    </span>
                                    <span
                                        onClick={() => setUpazila(null)}
                                        className={`breadcrumb-item ${
                                            !upazila ? 'active' : ''
                                        }`}>
                                        {district.label}
                                    </span>
                                </>
                            )}
                            {upazila && (
                                <>
                                    <span className="breadcrumb-separator">
                                        <RiArrowRightSLine />
                                    </span>
                                    <span className="breadcrumb-item active">
                                        {upazila.label}
                                    </span>
                                </>
                            )}
                        </div>

                        {/* Address list section */}
                        <div className="address-list">
                            {/* Division Select */}
                            {!division && (
                                <>
                                    <input
                                        type="text"
                                        placeholder="Search Division..."
                                        className="search-input"
                                        value={searchDivision}
                                        onChange={e =>
                                            setSearchDivision(e.target.value)
                                        }
                                    />
                                    <div className="address-list-items">
                                        {divisions
                                            .filter(d =>
                                                d.name
                                                    .toLowerCase()
                                                    .includes(
                                                        searchDivision.toLowerCase(),
                                                    ),
                                            )
                                            .map(d => (
                                                <div
                                                    key={d.id}
                                                    className="address-item"
                                                    onClick={() =>
                                                        setDivision({
                                                            value: d.id,
                                                            label: d.name,
                                                        })
                                                    }>
                                                    {d.name}
                                                </div>
                                            ))}
                                    </div>
                                </>
                            )}

                            {/* City Select */}
                            {division && !district && (
                                <>
                                    <input
                                        type="text"
                                        placeholder="Search City..."
                                        className="search-input"
                                        value={searchDistrict}
                                        onChange={e =>
                                            setSearchDistrict(e.target.value)
                                        }
                                    />
                                    <div className="address-list-items">
                                        {districts
                                            .filter(d =>
                                                d.name
                                                    .toLowerCase()
                                                    .includes(
                                                        searchDistrict.toLowerCase(),
                                                    ),
                                            )
                                            .map(d => (
                                                <div
                                                    key={d.id}
                                                    className="address-item"
                                                    onClick={() => {
                                                        setDistrict({
                                                            value: d.id,
                                                            label: d.name,
                                                        })
                                                        fetchUpazilas(d.id)
                                                    }}>
                                                    {d.name}
                                                </div>
                                            ))}
                                    </div>
                                </>
                            )}

                            {/* Area Select */}
                            {district && (
                                <>
                                    <input
                                        type="text"
                                        placeholder="Search Area..."
                                        className="search-input"
                                        value={searchUpazila}
                                        onChange={e =>
                                            setSearchUpazila(e.target.value)
                                        }
                                    />
                                    <div className="address-list-items">
                                        {upazilas
                                            .filter(u =>
                                                u.name
                                                    .toLowerCase()
                                                    .includes(
                                                        searchUpazila.toLowerCase(),
                                                    ),
                                            )
                                            .map(u => (
                                                <div
                                                    key={u.id}
                                                    className="address-item"
                                                    onClick={() => {
                                                        setUpazila({
                                                            value: u.id,
                                                            label: u.name,
                                                        })
                                                        setIsChangeOpen(false)
                                                    }}>
                                                    {u.name}
                                                </div>
                                            ))}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* Delivery info: render differently depending on shop.delivery_option */}
            <div style={styles.deliveryInfo}>
                <div style={styles.areaName}>
                    <div style={styles.icon}>
                        <MdOutlineLocalShipping />
                    </div>
                    <div style={styles.contentText}>
                        <h4 style={styles.heading}>
                            {shop?.delivery_option === 2
                                ? 'Free Delivery'
                                : 'Home Delivery'}
                        </h4>
                        {/* Delivery time: show range and guaranteed date if available */}
                        <span style={styles.timeRange}>
                            {(() => {
                                // If shop.delivery_time is set and matches 'X - Y Days'
                                const deliveryTime =
                                    product?.delivery_time || ''
                                const match = deliveryTime.match(
                                    /(\d+)\s*-\s*(\d+)/,
                                )
                                if (match) {
                                    const minDays = parseInt(match[1], 10)
                                    const maxDays = parseInt(match[2], 10)
                                    const today = new Date()
                                    const minDate = new Date(today)
                                    minDate.setDate(today.getDate() + minDays)
                                    const maxDate = new Date(today)
                                    maxDate.setDate(today.getDate() + maxDays)
                                    // Format as '26-28 Oct'
                                    const format = d =>
                                        `${d.getDate()} ${d.toLocaleString(
                                            'en-US',
                                            { month: 'short' },
                                        )}`
                                    let result = `Guaranteed by ${format(
                                        minDate,
                                    )}`
                                    if (
                                        minDate.getDate() !==
                                            maxDate.getDate() ||
                                        minDate.getMonth() !==
                                            maxDate.getMonth()
                                    ) {
                                        // If different, show range
                                        result = `Guaranteed by ${minDate.getDate()}-${maxDate.getDate()} ${maxDate.toLocaleString(
                                            'en-US',
                                            { month: 'short' },
                                        )}`
                                    }
                                    return result
                                }
                                // fallback
                                return deliveryTime || '4 - 5 days'
                            })()}
                        </span>
                        {/* Additional details per delivery mode */}
                        {shop?.delivery_option === 0 && (
                            <div style={{ marginTop: 8 }}>
                                <div style={{ fontSize: 14, color: '#555' }}>
                                    Inside Dhaka:{' '}
                                    {formatCurrency(
                                        Number(shop?.inside_dhaka) || 0,
                                        shop?.country,
                                    )}
                                </div>
                                <div style={{ fontSize: 14, color: '#555' }}>
                                    Outside Dhaka:{' '}
                                    {formatCurrency(
                                        Number(shop?.outside_dhaka) || 0,
                                        shop?.country,
                                    )}
                                </div>
                                {Number(shop?.free_delivery_amount) > 0 && (
                                    <div
                                        style={{ fontSize: 13, color: '#777' }}>
                                        Free for orders ≥{' '}
                                        {formatCurrency(
                                            Number(shop?.free_delivery_amount),
                                            shop?.country,
                                        )}
                                    </div>
                                )}
                            </div>
                        )}

                        {shop?.delivery_option === 1 && (
                            <div style={{ marginTop: 8 }}>
                                <div style={{ fontSize: 14, color: '#555' }}>
                                    Default:{' '}
                                    {formatCurrency(
                                        Number(shop?.default_delivery_charge) ||
                                            0,
                                        shop?.country,
                                    )}
                                </div>
                                {(district || upazila) && (
                                    <div
                                        style={{
                                            fontSize: 14,
                                            color: '#444',
                                            marginTop: 6,
                                        }}>
                                        Area charge:{' '}
                                        {isFreeDelivery
                                            ? 'FREE'
                                            : formatCurrency(
                                                  Number(
                                                      effectiveDeliveryCharge,
                                                  ) || 0,
                                                  shop?.country,
                                              )}
                                    </div>
                                )}
                            </div>
                        )}

                        {shop?.delivery_option === 2 && (
                            <div
                                style={{
                                    marginTop: 8,
                                    fontSize: 14,
                                    color: '#4CAF50',
                                }}>
                                Free delivery active for this shop
                            </div>
                        )}
                    </div>
                </div>

                <span style={styles.freeTag}>
                    {isFreeDelivery
                        ? 'FREE'
                        : formatCurrency(
                              Number(effectiveDeliveryCharge) || 0,
                              shop?.country,
                          )}
                </span>
            </div>
            {/* Advance payment logic for Cash on Delivery/Percentage */}
            <div style={styles.deliveryInfo}>
                <div style={styles.areaName}>
                    <div style={styles.icon}>
                        <BsCashStack />
                    </div>
                    <div style={styles.contentText}>
                        <h4 style={styles.heading}>
                            {(() => {
                                // 0: No Advance Payment
                                if (
                                    !shop?.advance_type ||
                                    shop?.advance_type === '0'
                                ) {
                                    return 'Cash on Delivery Available'
                                }
                                // 1: Advance Delivery Charge
                                if (shop?.advance_type === '1') {
                                    return 'Advance Delivery Charge Required'
                                }
                                // 2: Advance Full Payment
                                if (shop?.advance_type === '2') {
                                    return 'Advance Full Payment Required'
                                }
                                // 3: Payment by Percentage
                                if (
                                    shop?.advance_type === '3' &&
                                    shop?.advance_parcent
                                ) {
                                    return `${shop.advance_parcent}% Advance Payment Required`
                                }
                                return null
                            })()}
                        </h4>
                    </div>
                </div>
            </div>

            {/* Return & Warranty Section */}
            <div style={styles.warrantySection}>
                <div style={styles.warrantyTitle}>
                    <h3 style={styles.sstitle}>Return & Warranty</h3>
                    <span>
                        <PiWarningCircleLight style={styles.icon} />
                    </span>
                </div>

                <div>
                    <div style={styles.warrantyItem}>
                        <IoMdCheckboxOutline style={styles.checkIcon} />
                        <span style={styles.warrantyText}>100% Authentic</span>
                    </div>

                    {product?.order_return_time && (
                        <div style={styles.warrantyItem}>
                            <MdOutlineUpdate style={styles.checkIcon} />
                            <div style={styles.contentText}>
                                <span style={styles.warrantyText}>
                                    {product?.order_return_time}
                                </span>
                            </div>
                        </div>
                    )}

                    <div style={styles.warrantyItem}>
                        <IoMdCheckboxOutline style={styles.checkIcon} />
                        {product?.warranty ? (
                            <span style={styles.warrantyText}>
                                Warranty {product.warranty}
                            </span>
                        ) : (
                            <span style={styles.warrantyText}>
                                Warranty not available
                            </span>
                        )}
                        {/* <span style={styles.warrantyText}>
                            Warranty not available
                        </span> */}
                        {/* <span style={styles.warrantyText}>
                            Warranty not available
                        </span> */}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductDeliveryArea
