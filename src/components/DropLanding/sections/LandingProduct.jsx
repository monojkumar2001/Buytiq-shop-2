import Link from 'next/link'
import React, { useState, useEffect } from 'react'
import LandingProductDetails from '../../Template2/LandingProductDetails'
import useSWR from 'swr'
import LandingReviews from '../../Template2/LandingReviews'
import { useRouter } from 'next/router'
import { useShop } from '@/hooks/ShopContext'
import EditableText from '../EditableText'
import EditableImage from '../EditableImage'
import { fetcher } from '@/lib/fetcher'

const LandingProduct = ({ data, onUpdate, isViewMode = false }) => {
    const { shop } = useShop()
    const router = useRouter()
    const { page, slug } = router.query
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL

    const [activeTab, setActiveTab] = useState(1)
    const [product, setProduct] = useState(null)

    const handleTabClick = index => {
        setActiveTab(index)
    }

    // Determine API URL based on whether it's ID or slug
    const apiUrl = page
        ? `${baseUri}/api/landing-pages/show?page=${page}`
        : slug
        ? `${baseUri}/api/landing-pages/${slug}`
        : null

    const { data: apiData, error } = useSWR(apiUrl, fetcher)

    useEffect(() => {
        if (apiData?.product) {
            setProduct(apiData.product)
        }
    }, [apiData])

    // Use data from props if available (for drag and drop editing)
    const currentProduct = data?.product || product
    const colorData =
        typeof data?.color === 'string'
            ? data.color
            : data?.color?.color || '#7922e6'

    console.log('LandingProduct sf:', colorData)

    // Error handling
    if (error) {
        return (
            <section className="landing-product cpt-6" id="order">
                <div className="container">
                    <div className="alert alert-danger">
                        Error loading product: {error.message}
                    </div>
                </div>
            </section>
        )
    }

    // Loading state
    if (!currentProduct) {
        return (
            <section className="landing-product cpt-6" id="order">
                <div className="container">
                    <div className="text-center">
                        <div className="spinner-border" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                        <p className="mt-2">Loading product...</p>
                    </div>
                </div>
            </section>
        )
    }

    console.log('LandingProduct currentProduct:', currentProduct)
    return (
        <section className="landing-product cpt-6" id="order">
            <div className="container">
                <div className="landing-product-wrapper">
                    <LandingProductDetails
                        product={currentProduct}
                        shop={shop}
                        colorData={colorData}
                        baseUri={baseUri}
                        reviews_count={currentProduct?.reviews_count}
                        average_rating={currentProduct?.average_rating}
                    />

                    <div className="product-description-wrapper">
                        <div className="product-des-header">
                            <div
                                className={`product-des-item ${
                                    activeTab === 1 ? 'active' : ''
                                }`}
                                onClick={() => handleTabClick(1)}>
                                <h4
                                    style={{
                                        color:
                                            activeTab === 1
                                                ? colorData || '#7922e6'
                                                : '',
                                        transition: 'color 0.3s ease',
                                    }}>
                                    Description
                                </h4>
                            </div>
                            <div
                                className={`product-des-item ${
                                    activeTab === 2 ? 'active' : ''
                                }`}
                                onClick={() => handleTabClick(2)}>
                                <h4
                                    style={{
                                        color:
                                            activeTab === 2
                                                ? colorData || '#7922e6'
                                                : '',
                                        transition: 'color 0.3s ease',
                                    }}>
                                    Additional Info
                                </h4>
                            </div>
                            <div
                                className={`product-des-item ${
                                    activeTab === 3 ? 'active' : ''
                                }`}
                                onClick={() => handleTabClick(3)}>
                                <h4
                                    style={{
                                        color:
                                            activeTab === 3
                                                ? colorData || '#7922e6'
                                                : '',
                                        transition: 'color 0.3s ease',
                                    }}>
                                    Review
                                </h4>
                            </div>
                        </div>

                        {/* 
                        <div className="product-des-content-wrapper">
                            <div
                                className={`${activeTab === 1 ? 'active' : ''
                                    } product-des-content`}>
                                <EditableText
                                    tag="h4"
                                    value="Description"
                                    className="mb-3"
                                    onChange={(value) => onUpdate && onUpdate({ descriptionTitle: value })}
                                    isViewMode={isViewMode}
                                />
                                <EditableText
                                    tag="div"
                                    value={currentProduct?.description || 'No description available'}
                                    onChange={(value) => onUpdate && onUpdate({ description: value })}
                                    isViewMode={isViewMode}
                                />
                            </div>
                            <div
                                className={`${activeTab === 2 ? 'active' : ''
                                    } product-des-content`}>
                                <EditableText
                                    tag="h4"
                                    value="Additional Information"
                                    className="mb-3"
                                    onChange={(value) => onUpdate && onUpdate({ additionalInfoTitle: value })}
                                    isViewMode={isViewMode}
                                />
                                <div className="table-responsive additional-table">
                                    <table className="table table-hover">
                                        <thead>
                                            <tr>
                                                <th scope="col">Type</th>
                                                <th scope="col">Info</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {currentProduct?.product_details?.length >
                                                0 ? (
                                                currentProduct.product_details.map(
                                                    (detail, index) => (
                                                        <tr key={index}>
                                                            <td>
                                                                <p>
                                                                    {
                                                                        detail.detail_type
                                                                    }
                                                                </p>
                                                            </td>
                                                            <td>
                                                                <p>
                                                                    {
                                                                        detail.detail_description
                                                                    }
                                                                </p>
                                                            </td>
                                                        </tr>
                                                    ),
                                                )
                                            ) : (
                                                <tr>
                                                    <td colSpan="2">
                                                        <p>
                                                            No additional
                                                            information
                                                            available
                                                        </p>
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <div
                                className={`${activeTab === 3 ? 'active' : ''
                                    } product-des-content`}>
                                <LandingReviews
                                    product_id={currentProduct?.id}
                                    shop={shop}
                                    baseUri={baseUri}
                                />
                            </div>
                        </div> */}
                        <div className="product-des-content-wrapper">
                            <div
                                className={`${
                                    activeTab === 1 ? 'active' : ''
                                } product-des-content`}>
                                <h4>Description</h4>
                                <div
                                    dangerouslySetInnerHTML={{
                                        __html:
                                            product?.description ||
                                            'No description available',
                                    }}></div>
                            </div>
                            <div
                                className={`${
                                    activeTab === 2 ? 'active' : ''
                                } product-des-content`}>
                                <h4>Additional Information</h4>
                                <div className="table-responsive additional-table">
                                    <table className="table table-hover">
                                        <thead>
                                            <tr>
                                                <th scope="col">Type</th>
                                                <th scope="col">Info</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {product?.product_details?.length >
                                            0 ? (
                                                product.product_details.map(
                                                    (detail, index) => (
                                                        <tr key={index}>
                                                            <td>
                                                                <p>
                                                                    {
                                                                        detail.detail_type
                                                                    }
                                                                </p>
                                                            </td>
                                                            <td>
                                                                <p>
                                                                    {
                                                                        detail.detail_description
                                                                    }
                                                                </p>
                                                            </td>
                                                        </tr>
                                                    ),
                                                )
                                            ) : (
                                                <tr>
                                                    <td colSpan="2">
                                                        <p>
                                                            No additional
                                                            information
                                                            available
                                                        </p>
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <div
                                className={`${
                                    activeTab === 3 ? 'active' : ''
                                } product-des-content`}>
                                <LandingReviews
                                    product_id={product?.id}
                                    shop={shop}
                                    baseUri={baseUri}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default LandingProduct
