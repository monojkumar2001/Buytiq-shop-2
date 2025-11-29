import React, { useState } from 'react'
import useSWR from 'swr'
import { IoIosArrowUp } from 'react-icons/io'
const fetcher = url => fetch(url).then(res => res.json())

function SideColor({
    userId,
    shopId,
    collapsed,
    loading,
    setLoading,
    selectedColor,
    baseUri,
    handleColorClick,
    toggleCollapse,
}) {
    const [showAllColors, setShowAllColors] = useState(false)
    const INITIAL_DISPLAY_COUNT = 5
    // Use SWR to fetch colors
    const { data, error } = useSWR(
        userId
            ? `${baseUri}/api/shop-colors/${userId}${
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
        console.error('Error fetching colors:', error)
        return <p>Error loading colors.</p>
    }

    if (!data) {
        return (
            <div className="widget widget-collapsible">
                <div
                    className="widget-title"
                    onClick={() => toggleCollapse('color')}
                    style={{ cursor: 'pointer' }}>
                    <button>Color</button>
                    <span
                        className={`arrow-icon ${
                            collapsed.color ? 'rotated' : ''
                        }`}>
                        <IoIosArrowUp />
                    </span>
                </div>
                {collapsed.color && (
                    <div className="widget-body">
                        {/* Skeleton loader for color */}
                        <div className="skeleton-color-loader">
                            {[...Array(5)].map((_, index) => (
                                <div
                                    className="skeleton-color-item"
                                    key={index}>
                                    <div className="skeleton-color-button"></div>
                                    <div className="skeleton-color-text"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        )
    }

    const colors = Array.isArray(data)
        ? data
        : Array.isArray(data?.data)
        ? data.data
        : []

    const displayedColors = showAllColors
        ? colors
        : colors.slice(0, INITIAL_DISPLAY_COUNT)

    const hasMore = colors.length > INITIAL_DISPLAY_COUNT

    return (
        <>
            {colors.length > 0 && (
                <div className="widget widget-collapsible">
                    <div
                        className="widget-title"
                        onClick={() => toggleCollapse('color')}
                        style={{ cursor: 'pointer' }}>
                        <button>Color</button>
                        <span
                            className={`arrow-icon ${
                                collapsed.color ? 'rotated' : ''
                            }`}>
                            <IoIosArrowUp />
                        </span>
                    </div>
                    {collapsed.color && (
                        <div className="widget-body">
                            {displayedColors.map(color => (
                                <div className="filter-item" key={color.id}>
                                    <div className="d-flex align-items-center gap-2 pt-2">
                                        <input
                                            type="checkbox"
                                            id={`color-${color.id}`}
                                            className="custom-control-input"
                                            checked={selectedColor?.includes(
                                                color.id,
                                            )}
                                            onChange={() =>
                                                handleColorClick(color.id)
                                            }
                                        />
                                        <label
                                            className="custom-control-label"
                                            htmlFor={`color-${color.id}`}>
                                            {color.color}
                                        </label>
                                    </div>
                                    <span className="item-count">
                                        {color.count ?? 0}
                                    </span>
                                </div>
                            ))}
                            {hasMore && (
                                <div className="view-more-wrapper mt-3">
                                    <button
                                        className="view-more-btn"
                                        onClick={e => {
                                            e.stopPropagation()
                                            setShowAllColors(!showAllColors)
                                        }}>
                                        {showAllColors
                                            ? 'View Less'
                                            : `View More (${
                                                  colors.length -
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

export default SideColor
