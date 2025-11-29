import React, { useState } from 'react'
import useSWR from 'swr'
import { IoIosArrowUp } from 'react-icons/io'

const fetcher = url => fetch(url).then(res => res.json())

function SideBrand({
    userId,
    collapsed,
    baseUri,
    selectedBrands,
    handleCheckboxChange,
    toggleCollapse,
}) {
    const [showAllBrands, setShowAllBrands] = useState(false)
    const INITIAL_DISPLAY_COUNT = 5
    const { data, error } = useSWR(
        userId ? `${baseUri}/api/brands/${userId}` : null,
        fetcher,
    )

    if (error) {
        console.error('Error fetching brands:', error)
        return <p>Error loading brands.</p>
    }

    if (!data) {
        return (
            <div className="widget widget-collapsible">
                <div
                    className="widget-title"
                    onClick={() => toggleCollapse('brand')}
                    style={{ cursor: 'pointer' }}>
                    <button>Brand</button>
                    <span
                        className={`arrow-icon ${
                            collapsed.brand ? 'rotated' : ''
                        }`}>
                        <IoIosArrowUp />
                    </span>
                </div>
                {collapsed.brand && (
                    <div className="widget-body">
                        <div className="skeleton-brand-loader">
                            {[...Array(5)].map((_, index) => (
                                <div
                                    className="skeleton-brand-item"
                                    key={index}>
                                    <div className="skeleton-brand-checkbox"></div>
                                    <div className="skeleton-brand-text"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        )
    }

    const brands = Array.isArray(data?.data)
        ? data.data
        : Array.isArray(data)
        ? data
        : []

    const displayedBrands = showAllBrands
        ? brands
        : brands.slice(0, INITIAL_DISPLAY_COUNT)

    const hasMore = brands.length > INITIAL_DISPLAY_COUNT

    return (
        <>
            {brands.length > 0 && (
                <div className="widget widget-collapsible">
                    <div
                        className="widget-title"
                        onClick={() => toggleCollapse('brand')}
                        style={{ cursor: 'pointer' }}>
                        <button>Brand</button>
                        <span
                            className={`arrow-icon ${
                                collapsed.brand ? 'rotated' : ''
                            }`}>
                            <IoIosArrowUp />
                        </span>
                    </div>

                    {collapsed.brand && (
                        <div className="widget-body">
                            <div className="filter-items">
                                {displayedBrands.map(brand => (
                                    <div className="filter-item" key={brand.id}>
                                        <div className="d-flex align-items-center gap-2">
                                            <input
                                                type="checkbox"
                                                id={`brand-${brand.id}`}
                                                className="custom-control-input"
                                                checked={selectedBrands.includes(
                                                    brand.id,
                                                )}
                                                onChange={() =>
                                                    handleCheckboxChange(
                                                        'brand',
                                                        brand.id,
                                                    )
                                                }
                                            />
                                            <label
                                                className="custom-control-label"
                                                htmlFor={`brand-${brand.id}`}>
                                                {brand.name}
                                            </label>
                                        </div>
                                        <span className="item-count">
                                            {brand.products_count ??
                                                brand.count ??
                                                0}
                                        </span>
                                    </div>
                                ))}
                                {hasMore && (
                                    <div className="view-more-wrapper mt-3">
                                        <button
                                            className="view-more-btn"
                                            onClick={e => {
                                                e.stopPropagation()
                                                setShowAllBrands(!showAllBrands)
                                            }}>
                                            {showAllBrands
                                                ? 'View Less'
                                                : `View More (${
                                                      brands.length -
                                                      INITIAL_DISPLAY_COUNT
                                                  })`}
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </>
    )
}

export default SideBrand
