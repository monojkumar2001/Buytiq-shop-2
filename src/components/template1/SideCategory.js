import React, { useState, useEffect } from 'react'
import useSWR from 'swr'
import { IoIosArrowUp, IoIosArrowDown } from 'react-icons/io'

const fetcher = url => fetch(url).then(res => res.json())

function SideCategory({
    userId,
    shopId,
    collapsed,
    loading,
    setLoading,
    baseUri,
    selectedCategories,
    selectedSubCategories,
    handleCheckboxChange,
    toggleCollapse,
}) {
    const [activeCategoryId, setActiveCategoryId] = useState(null)
    const [showAllCategories, setShowAllCategories] = useState(false)
    const INITIAL_DISPLAY_COUNT = 5

    const handleActiveCategory = id =>
        setActiveCategoryId(prev => (prev === id ? null : id))

    // Use SWR to fetch categories - MUST be before useEffect that uses 'data'
    const { data, error } = useSWR(
        userId
            ? `${baseUri}/api/categories-with-subcategories/${userId}${
                  shopId ? `?shop_id=${shopId}` : ''
              }`
            : null,
        fetcher,
    )

    // Auto-expand category if it's selected or has selected sub-categories
    useEffect(() => {
        if (data) {
            const categories = Array.isArray(data)
                ? data
                : Array.isArray(data?.data)
                ? data.data
                : []

            // Find if any selected category has sub-categories
            const expandedCategory = categories.find(cat => {
                const hasSelectedSubCategory = cat.sub_categories?.some(sub =>
                    selectedSubCategories.includes(sub.id),
                )
                const isSelected =
                    selectedCategories.includes(cat.id) &&
                    cat.sub_categories?.length > 0
                return hasSelectedSubCategory || isSelected
            })

            if (expandedCategory && activeCategoryId !== expandedCategory.id) {
                setActiveCategoryId(expandedCategory.id)
            }
        }
    }, [selectedCategories, selectedSubCategories, data, activeCategoryId])

    if (error) {
        console.error('Error fetching categories:', error)
        return <p>Error loading categories.</p>
    }

    if (!data) {
        return (
            <div className="widget widget-collapsible">
                <div
                    className="widget-title"
                    onClick={() => toggleCollapse('category')}
                    style={{ cursor: 'pointer' }}>
                    <button>Category</button>
                    <span
                        className={`arrow-icon ${
                            collapsed.category ? 'rotated' : ''
                        }`}>
                        <IoIosArrowUp />
                    </span>
                </div>
                {collapsed.category && (
                    <div className="widget-body">
                        <div className="filter-items skeleton-category-loader">
                            {[...Array(5)].map((_, index) => (
                                <div
                                    className="skeleton-category-item"
                                    key={index}>
                                    <div className="skeleton-category-checkbox"></div>
                                    <div className="skeleton-category-text"></div>
                                    <div className="skeleton-category-count"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        )
    }

    const categories = Array.isArray(data)
        ? data
        : Array.isArray(data?.data)
        ? data.data
        : []

    const displayedCategories = showAllCategories
        ? categories
        : categories.slice(0, INITIAL_DISPLAY_COUNT)

    const hasMore = categories.length > INITIAL_DISPLAY_COUNT

    return (
        <div className="widget widget-collapsible">
            <div
                className="widget-title"
                onClick={() => toggleCollapse('category')}
                style={{ cursor: 'pointer' }}>
                <button>Category</button>
                <span
                    className={`arrow-icon ${
                        collapsed.category ? 'rotated' : ''
                    }`}>
                    <IoIosArrowUp />
                </span>
            </div>
            {collapsed.category && (
                <div className="widget-body">
                    <div className="filter-items">
                        {categories.length === 0 ? (
                            <p>No categories available</p>
                        ) : (
                            <>
                                {displayedCategories.map(category => (
                                    <div
                                        className={`filter-category-item ${
                                            activeCategoryId === category.id
                                                ? 'active'
                                                : ''
                                        }`}
                                        key={category.id}
                                        onClick={() =>
                                            handleActiveCategory(category.id)
                                        }>
                                        <div className="d-flex cursor-pointer align-items-center w-100 justify-content-between pt-2  gap-2">
                                            <div
                                                className="d-flex align-items-center gap-2"
                                                onClick={e =>
                                                    e.stopPropagation()
                                                }>
                                                <input
                                                    type="checkbox"
                                                    id={`cat-${category.id}`}
                                                    className="custom-control-input"
                                                    checked={selectedCategories.includes(
                                                        category.id,
                                                    )}
                                                    onClick={e =>
                                                        e.stopPropagation()
                                                    }
                                                    onChange={() =>
                                                        handleCheckboxChange(
                                                            'category',
                                                            category.id,
                                                        )
                                                    }
                                                />
                                                <label
                                                    className="custom-control-label"
                                                    htmlFor={`cat-${category.id}`}
                                                    onClick={e =>
                                                        e.stopPropagation()
                                                    }>
                                                    {category.name}
                                                </label>
                                            </div>
                                            {Array.isArray(
                                                category.sub_categories,
                                            ) &&
                                            category.sub_categories.length >
                                                0 ? (
                                                <span
                                                    className="arrow-down"
                                                    style={{
                                                        pointerEvents: 'none',
                                                    }}>
                                                    <IoIosArrowDown />
                                                </span>
                                            ) : (
                                                <span
                                                    className="item-count"
                                                    onClick={e =>
                                                        e.stopPropagation()
                                                    }>
                                                    {typeof category.product_count !==
                                                    'undefined'
                                                        ? category.product_count
                                                        : typeof category.count !==
                                                          'undefined'
                                                        ? category.count
                                                        : 0}
                                                </span>
                                            )}
                                        </div>
                                        {Array.isArray(
                                            category.sub_categories,
                                        ) &&
                                            category.sub_categories.length >
                                                0 && (
                                                <div
                                                    className={`sub-category-group ${
                                                        activeCategoryId ===
                                                        category.id
                                                            ? 'active'
                                                            : ''
                                                    }`}>
                                                    {category.sub_categories.map(
                                                        sub => (
                                                            <div
                                                                className="filter-sub-item ps-3 mt-2 w-100 d-flex justify-content-between align-items-center gap-2"
                                                                key={sub.id}
                                                                onClick={e =>
                                                                    e.stopPropagation()
                                                                }>
                                                                <div className="d-flex  align-items-center gap-2">
                                                                    <input
                                                                        type="checkbox"
                                                                        id={`sub-${sub.id}`}
                                                                        className="custom-control-input"
                                                                        checked={
                                                                            Array.isArray(
                                                                                selectedSubCategories,
                                                                            ) &&
                                                                            selectedSubCategories.includes(
                                                                                sub.id,
                                                                            )
                                                                        }
                                                                        onClick={e =>
                                                                            e.stopPropagation()
                                                                        }
                                                                        onChange={() =>
                                                                            handleCheckboxChange(
                                                                                'sub_category',
                                                                                sub.id,
                                                                            )
                                                                        }
                                                                    />
                                                                    <label
                                                                        className="custom-control-label"
                                                                        htmlFor={`sub-${sub.id}`}
                                                                        onClick={e =>
                                                                            e.stopPropagation()
                                                                        }>
                                                                        {
                                                                            sub.name
                                                                        }
                                                                    </label>
                                                                </div>
                                                                {typeof sub.product_count !==
                                                                    'undefined' && (
                                                                    <span
                                                                        className="item-count"
                                                                        onClick={e =>
                                                                            e.stopPropagation()
                                                                        }>
                                                                        {
                                                                            sub.product_count
                                                                        }
                                                                    </span>
                                                                )}
                                                            </div>
                                                        ),
                                                    )}
                                                </div>
                                            )}
                                    </div>
                                ))}
                                {hasMore && (
                                    <div className="view-more-wrapper mt-3">
                                        <button
                                            className="view-more-btn"
                                            onClick={e => {
                                                e.stopPropagation()
                                                setShowAllCategories(
                                                    !showAllCategories,
                                                )
                                            }}>
                                            {showAllCategories
                                                ? 'View Less'
                                                : `View More (${
                                                      categories.length -
                                                      INITIAL_DISPLAY_COUNT
                                                  })`}
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}

export default SideCategory
