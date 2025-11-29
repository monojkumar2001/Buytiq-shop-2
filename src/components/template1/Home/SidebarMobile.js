import React, { useEffect, useState } from 'react'
import SideCategory from '../SideCategory'
import SideSize from '../SideSize'
import SideBrand from '../SideBrand'
import SideColor from '../SideColor'
import PriceFilter from '../PriceFilter'
import { IoIosArrowDown } from 'react-icons/io'
import { IoCloseSharp } from 'react-icons/io5'

const SidebarMobile = ({
    userId,
    baseUri,
    shopId,
    selectedCategories,
    selectedSubCategories,
    handleCheckboxChange,
    selectedSizes,
    selectedBrands,
    selectedColor,
    handleColorClick,
    values,
    setValues,
    clearAllFilters,
    brands = [],
}) => {
    const [activeFilter, setActiveFilter] = useState(null)

    const toggleFilter = filterType => {
        setActiveFilter(activeFilter === filterType ? null : filterType)
    }

    const [collapsed, setCollapsed] = useState({
        category: true,
        size: true,
        color: true,
        price: true,
    })
    const toggleCollapse = section => {
        setCollapsed(prev => ({ ...prev, [section]: !prev[section] }))
    }

    const handleOverlayClick = e => {
        if (e.target.classList.contains('modal-search-overlay')) {
            setActiveFilter(null)
        }
    }

    return (
        <div className="sidebar-mobile">
            <div className="sidebar-top-filter">
                <button onClick={() => toggleFilter('category')}>
                    <span>Category</span>
                    <span>
                        <IoIosArrowDown />
                    </span>
                </button>
                <button onClick={() => toggleFilter('size')}>
                    <span>Size</span>
                    <span>
                        <IoIosArrowDown />
                    </span>
                </button>
                {brands.length > 0 && (
                    <button onClick={() => toggleFilter('brand')}>
                        <span>Brand</span>
                        <span>
                            <IoIosArrowDown />
                        </span>
                    </button>
                )}
                <button onClick={() => toggleFilter('color')}>
                    <span>Color</span>
                    <span>
                        <IoIosArrowDown />
                    </span>
                </button>
                <button onClick={() => toggleFilter('price')}>
                    <span>Price</span>
                    <span>
                        <IoIosArrowDown />
                    </span>
                </button>
                <button
                    onClick={() => {
                        clearAllFilters && clearAllFilters()
                        setActiveFilter(null)
                    }}>
                    <span>Clear All</span>
                    <span>
                        <IoCloseSharp />
                    </span>
                </button>
            </div>

            {activeFilter && (
                <div
                    className="modal-search-overlay"
                    onClick={handleOverlayClick}>
                    <div
                        className="modal-search-content"
                        onClick={e => e.stopPropagation()}>
                        {activeFilter === 'category' && (
                            <SideCategory
                                userId={userId}
                                shopId={shopId}
                                baseUri={baseUri}
                                collapsed={collapsed}
                                toggleCollapse={toggleCollapse}
                                selectedCategories={selectedCategories}
                                selectedSubCategories={selectedSubCategories}
                                handleCheckboxChange={handleCheckboxChange}
                            />
                        )}
                        {activeFilter === 'size' && (
                            <SideSize
                                userId={userId}
                                shopId={shopId}
                                collapsed={collapsed}
                                toggleCollapse={toggleCollapse}
                                baseUri={baseUri}
                                selectedSizes={selectedSizes}
                                handleCheckboxChange={handleCheckboxChange}
                            />
                        )}
                        {activeFilter === 'brand' && (
                            <SideBrand
                                userId={userId}
                                collapsed={collapsed}
                                toggleCollapse={toggleCollapse}
                                baseUri={baseUri}
                                selectedBrands={selectedBrands}
                                handleCheckboxChange={handleCheckboxChange}
                            />
                        )}
                        {activeFilter === 'color' && (
                            <SideColor
                                userId={userId}
                                shopId={shopId}
                                baseUri={baseUri}
                                collapsed={collapsed}
                                toggleCollapse={toggleCollapse}
                                handleColorClick={handleColorClick}
                                selectedColor={selectedColor}
                            />
                        )}
                        {activeFilter === 'price' && (
                            <PriceFilter
                                values={values}
                                collapsed={collapsed}
                                toggleCollapse={toggleCollapse}
                                setValues={setValues}
                            />
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}

export default SidebarMobile
