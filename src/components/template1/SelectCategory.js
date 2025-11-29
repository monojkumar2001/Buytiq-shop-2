import Link from 'next/link'
import React, { useEffect, useRef, useState } from 'react'
import { TbMoodSad2 } from 'react-icons/tb'
import { IoChevronDown, IoChevronUp } from 'react-icons/io5'

const SelectCategory = ({ shop, isOpen, closeModal }) => {
    if (!isOpen) return null

    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(true)
    const [openCategory, setOpenCategory] = useState(null)
    const [showAllCategories, setShowAllCategories] = useState(false)
    const INITIAL_DISPLAY_COUNT = 5
    const userId = shop?.user_id
    const fetched = useRef(false)

    useEffect(() => {
        if (fetched.current) return
        if (!userId || !shop?.id) return

        fetched.current = true

        const fetchCategories = async () => {
            try {
                const url = `${baseUri}/api/categories-with-subcategories/${userId}?shop_id=${shop.id}`
                const res = await fetch(url)
                const data = await res.json()
                setCategories(data.data || [])
            } catch (error) {
                console.error('Error fetching categories:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchCategories()
    }, [userId, shop?.id])

    const handleOverlayClick = e => {
        if (e.target.classList.contains('modal-search-overlay')) {
            closeModal()
        }
    }

    const toggleCategory = id => {
        setOpenCategory(prev => (prev === id ? null : id))
    }

    const displayedCategories = showAllCategories
        ? categories
        : categories.slice(0, INITIAL_DISPLAY_COUNT)
    const hasMore = categories.length > INITIAL_DISPLAY_COUNT

    return (
        <div onClick={handleOverlayClick} className="modal-search-overlay">
            <div
                className="modal-search-content"
                onClick={e => e.stopPropagation()}>
                <h2>Categories</h2>

                <div className="mobile-category-list">
                    {loading ? (
                        <p>Loading...</p>
                    ) : categories.length === 0 ? (
                        <div className="search-product-item-list pt-2">
                            <h2>
                                <TbMoodSad2 />
                            </h2>
                            <h3>No Categories Available.</h3>
                        </div>
                    ) : (
                        <ul className="mobile-category-lists">
                            {displayedCategories.map(category => (
                                <li
                                    key={category.id}
                                    className="mobile-category-item">
                                    <div className="mobile-category-header">
                                        {/* category name link */}
                                        <Link
                                            href={`/category/${category.id}`}
                                            onClick={closeModal}
                                            className="flex-1">
                                            {category.name}
                                        </Link>

                                        {/* toggle icon */}
                                        {category.sub_categories?.length >
                                            0 && (
                                            <button
                                                onClick={() =>
                                                    toggleCategory(category.id)
                                                }
                                                className="mobile-category-toggle">
                                                {openCategory ===
                                                category.id ? (
                                                    <IoChevronUp size={18} />
                                                ) : (
                                                    <IoChevronDown size={18} />
                                                )}
                                            </button>
                                        )}
                                    </div>

                                    {/* subcategories */}
                                    {openCategory === category.id &&
                                        category.sub_categories?.length > 0 && (
                                            <ul className="mobile-subcategory-list">
                                                {category.sub_categories.map(
                                                    sub => (
                                                        <li key={sub.id}>
                                                            <Link
                                                                href={`/category/${category.id}?sub=${sub.id}`}
                                                                onClick={
                                                                    closeModal
                                                                }>
                                                                {sub.name}
                                                            </Link>
                                                        </li>
                                                    ),
                                                )}
                                            </ul>
                                        )}
                                </li>
                            ))}
                            {hasMore && (
                                <li className="view-more-wrapper mt-0 ">
                                    <button
                                        className="view-more-btn"
                                        onClick={() =>
                                            setShowAllCategories(prev => !prev)
                                        }>
                                        {showAllCategories
                                            ? 'View Less'
                                            : `View More (${
                                                  categories.length -
                                                  INITIAL_DISPLAY_COUNT
                                              })`}
                                    </button>
                                </li>
                            )}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    )
}

export default SelectCategory
