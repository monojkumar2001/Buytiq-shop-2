import React, { useState, useEffect } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import EditableText from '../EditableText'
import EditableImage from '../EditableImage'
import EditableLink from '../EditableLink'
import useSWR from 'swr'
import { fetcher } from '@/lib/fetcher'
import { useShop } from '@/hooks/ShopContext'
import { useRouter } from 'next/router'

const OptimizedLandingProduct = ({ data, onUpdate, isViewMode = false }) => {
    const { shop } = useShop()
    const router = useRouter()
    const { page, slug } = router.query
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL

    const [activeTab, setActiveTab] = useState(1)
    const [product, setProduct] = useState(null)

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
    const colorData = data?.colorData || { color: '#7922e6' }

    const handleTabClick = index => {
        setActiveTab(index)
    }

    const handleProductUpdate = (field, value) => {
        if (onUpdate) {
            onUpdate({
                ...data,
                product: {
                    ...currentProduct,
                    [field]: value
                }
            })
        }
    }

    if (error) {
        return (
            <section className="landing-product cpt-6" id="order">
                <Container>
                    <div className="alert alert-danger">
                        Error loading product: {error.message}
                    </div>
                </Container>
            </section>
        )
    }

    if (!currentProduct) {
        return (
            <section className="landing-product cpt-6" id="order">
                <Container>
                    <div className="text-center">
                        <div className="spinner-border" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                        <p className="mt-2">Loading product...</p>
                    </div>
                </Container>
            </section>
        )
    }

    return (
        <section className="landing-product cpt-6" id="order">
            <Container>
                <Row className="align-items-center">
                    <Col lg={6}>
                        <div className="product-image-section">
                            <EditableImage
                                src={currentProduct.images?.[0]?.image_path || '/images/placeholder.jpg'}
                                alt={currentProduct.name}
                                className="img-fluid rounded shadow"
                                onChange={(image) => handleProductUpdate('image', image)}
                                isViewMode={isViewMode}
                            />
                        </div>
                    </Col>
                    <Col lg={6}>
                        <div className="product-details">
                            <EditableText
                                tag="h1"
                                className="product-title mb-3"
                                value={currentProduct.name}
                                onChange={(value) => handleProductUpdate('name', value)}
                                placeholder="Enter product name..."
                                isViewMode={isViewMode}
                            />

                            <EditableText
                                tag="p"
                                className="product-price mb-3"
                                value={`$${currentProduct.price}`}
                                onChange={(value) => {
                                    const price = value.replace('$', '')
                                    handleProductUpdate('price', price)
                                }}
                                placeholder="Enter product price..."
                                isViewMode={isViewMode}
                            />

                            <EditableText
                                tag="p"
                                className="product-description mb-4"
                                value={currentProduct.description}
                                onChange={(value) => handleProductUpdate('description', value)}
                                placeholder="Enter product description..."
                                isViewMode={isViewMode}
                            />

                            <div className="product-actions">
                                <EditableLink
                                    text="Add to Cart"
                                    className="btn btn-primary btn-lg me-3"
                                    href="#"
                                    onTextChange={(text) => onUpdate && onUpdate({ addToCartText: text })}
                                    onHrefChange={(href) => onUpdate && onUpdate({ addToCartLink: href })}
                                    isViewMode={isViewMode}
                                />
                                <EditableLink
                                    text="Buy Now"
                                    className="btn btn-outline-primary btn-lg"
                                    href="#"
                                    onTextChange={(text) => onUpdate && onUpdate({ buyNowText: text })}
                                    onHrefChange={(href) => onUpdate && onUpdate({ buyNowLink: href })}
                                    isViewMode={isViewMode}
                                />
                            </div>
                        </div>
                    </Col>
                </Row>

                {/* Product Tabs */}
                <Row className="mt-5">
                    <Col lg={12}>
                        <div className="product-tabs">
                            <div className="tab-navigation mb-4">
                                <button
                                    className={`tab-button ${activeTab === 1 ? 'active' : ''}`}
                                    onClick={() => handleTabClick(1)}
                                    style={{
                                        color: activeTab === 1 ? colorData.color : '',
                                        borderBottomColor: activeTab === 1 ? colorData.color : 'transparent'
                                    }}
                                >
                                    <EditableText
                                        tag="span"
                                        value="Description"
                                        onChange={(value) => onUpdate && onUpdate({ tab1Title: value })}
                                        isViewMode={isViewMode}
                                    />
                                </button>
                                <button
                                    className={`tab-button ${activeTab === 2 ? 'active' : ''}`}
                                    onClick={() => handleTabClick(2)}
                                    style={{
                                        color: activeTab === 2 ? colorData.color : '',
                                        borderBottomColor: activeTab === 2 ? colorData.color : 'transparent'
                                    }}
                                >
                                    <EditableText
                                        tag="span"
                                        value="Additional Info"
                                        onChange={(value) => onUpdate && onUpdate({ tab2Title: value })}
                                        isViewMode={isViewMode}
                                    />
                                </button>
                                <button
                                    className={`tab-button ${activeTab === 3 ? 'active' : ''}`}
                                    onClick={() => handleTabClick(3)}
                                    style={{
                                        color: activeTab === 3 ? colorData.color : '',
                                        borderBottomColor: activeTab === 3 ? colorData.color : 'transparent'
                                    }}
                                >
                                    <EditableText
                                        tag="span"
                                        value="Reviews"
                                        onChange={(value) => onUpdate && onUpdate({ tab3Title: value })}
                                        isViewMode={isViewMode}
                                    />
                                </button>
                            </div>

                            <div className="tab-content">
                                {activeTab === 1 && (
                                    <div className="tab-pane active">
                                        <EditableText
                                            tag="div"
                                            className="product-description-content"
                                            value={currentProduct.description || 'No description available'}
                                            onChange={(value) => handleProductUpdate('description', value)}
                                            placeholder="Enter product description..."
                                            isViewMode={isViewMode}
                                        />
                                    </div>
                                )}

                                {activeTab === 2 && (
                                    <div className="tab-pane active">
                                        <div className="additional-info">
                                            <h4>Additional Information</h4>
                                            <div className="table-responsive">
                                                <table className="table table-hover">
                                                    <thead>
                                                        <tr>
                                                            <th>Type</th>
                                                            <th>Info</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {currentProduct.product_details?.length > 0 ? (
                                                            currentProduct.product_details.map((detail, index) => (
                                                                <tr key={index}>
                                                                    <td>
                                                                        <EditableText
                                                                            tag="span"
                                                                            value={detail.detail_type}
                                                                            onChange={(value) => {
                                                                                const updatedDetails = [...currentProduct.product_details]
                                                                                updatedDetails[index].detail_type = value
                                                                                handleProductUpdate('product_details', updatedDetails)
                                                                            }}
                                                                            isViewMode={isViewMode}
                                                                        />
                                                                    </td>
                                                                    <td>
                                                                        <EditableText
                                                                            tag="span"
                                                                            value={detail.detail_description}
                                                                            onChange={(value) => {
                                                                                const updatedDetails = [...currentProduct.product_details]
                                                                                updatedDetails[index].detail_description = value
                                                                                handleProductUpdate('product_details', updatedDetails)
                                                                            }}
                                                                            isViewMode={isViewMode}
                                                                        />
                                                                    </td>
                                                                </tr>
                                                            ))
                                                        ) : (
                                                            <tr>
                                                                <td colSpan="2">
                                                                    <p>No additional information available</p>
                                                                </td>
                                                            </tr>
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 3 && (
                                    <div className="tab-pane active">
                                        <div className="reviews-section">
                                            <h4>Customer Reviews</h4>
                                            <p>Reviews will be displayed here</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    )
}

export default OptimizedLandingProduct
