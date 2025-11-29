import React, { useState } from 'react'
import useSWR from 'swr'
import { IoIosArrowUp } from 'react-icons/io'
const fetcher = url => fetch(url).then(res => res.json())

function SideSize({
    userId,
    shopId,
    collapsed,
    loading,
    selectedSizes,
    setLoading,
    baseUri,
    handleCheckboxChange,
    toggleCollapse,
}) {
    const [showAllSizes, setShowAllSizes] = useState(false)
    const INITIAL_DISPLAY_COUNT = 5
    // Use SWR to fetch the sizes
    const { data, error } = useSWR(
        userId
            ? `${baseUri}/api/shop-sizes/${userId}${
                  shopId ? `?shop_id=${shopId}` : ''
              }`
            : null, // Only fetch if userId is available
        fetcher,
        // {
        //     revalidateOnFocus: false, // Don't re-fetch on focus
        //     refreshInterval: 10000, // Automatically refresh every 10 seconds
        // },
    )

    if (error) {
        console.error('Error fetching sizes:', error)
        return <p>Error loading sizes.</p>
    }

    if (!data) {
        return (
            <div className="widget widget-collapsible">
                <div
                    className="widget-title"
                    onClick={() => toggleCollapse('size')}
                    style={{ cursor: 'pointer' }}>
                    <button>Size</button>
                    <span
                        className={`arrow-icon ${
                            collapsed.size ? 'rotated' : ''
                        }`}>
                        <IoIosArrowUp />
                    </span>
                </div>
                {collapsed.size && (
                    <div className="widget-body">
                        {/* Skeleton loader for size */}
                        <div className="skeleton-size-loader">
                            {[...Array(5)].map((_, index) => (
                                <div className="skeleton-size-item" key={index}>
                                    <div className="skeleton-size-checkbox"></div>
                                    <div className="skeleton-size-text"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        )
    }

    const sizes = Array.isArray(data)
        ? data
        : Array.isArray(data?.data)
        ? data.data
        : []

    const displayedSizes = showAllSizes
        ? sizes
        : sizes.slice(0, INITIAL_DISPLAY_COUNT)

    const hasMore = sizes.length > INITIAL_DISPLAY_COUNT

    return (
        <>
            {sizes.length > 0 && (
                <div className="widget widget-collapsible">
                    <div
                        className="widget-title"
                        onClick={() => toggleCollapse('size')}
                        style={{ cursor: 'pointer' }}>
                        <button>Size</button>
                        <span
                            className={`arrow-icon ${
                                collapsed.size ? 'rotated' : ''
                            }`}>
                            <IoIosArrowUp />
                        </span>
                    </div>
                    {collapsed.size && (
                        <div className="widget-body">
                            {displayedSizes.map((size, index) => (
                                <div className="filter-item" key={index}>
                                    <div className="d-flex align-items-center gap-2 pt-2">
                                        <input
                                            type="checkbox"
                                            id={`size-${index}`}
                                            className="custom-control-input"
                                            checked={selectedSizes.includes(
                                                size.id,
                                            )}
                                            onChange={() =>
                                                handleCheckboxChange(
                                                    'size',
                                                    size.id,
                                                )
                                            }
                                        />
                                        <label
                                            className="custom-control-label"
                                            htmlFor={`size-${index}`}>
                                            {size.size}
                                        </label>
                                    </div>
                                    <span className="item-count">
                                        {size.count ?? 0}
                                    </span>
                                </div>
                            ))}
                            {hasMore && (
                                <div className="view-more-wrapper mt-3">
                                    <button
                                        className="view-more-btn"
                                        onClick={e => {
                                            e.stopPropagation()
                                            setShowAllSizes(!showAllSizes)
                                        }}>
                                        {showAllSizes
                                            ? 'View Less'
                                            : `View More (${
                                                  sizes.length -
                                                  INITIAL_DISPLAY_COUNT
                                              })`}
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}
        </>
    )
}

export default SideSize
