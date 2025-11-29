import React, { useEffect, useState } from 'react'
import { Range } from 'react-range'
import debounce from 'lodash.debounce' // Import debounce from lodash
import { IoIosArrowUp } from 'react-icons/io'

function PriceFilter({ collapsed, toggleCollapse, values, setValues, topPrice }) {
    // Set initial values with topPrice (if available)
    useEffect(() => {
        if (topPrice) {
            setValues([values[0], topPrice]); // Update max value when topPrice changes
        }
    }, [topPrice]);

    // Debounced function to update values
    const debouncedSetValues = debounce(([minPrice, maxPrice]) => {
        setValues([minPrice, maxPrice])
    }, 100) // 100ms debounce delay

    // Ensuring that the minPrice and maxPrice stay within the bounds of the range
    useEffect(() => {
        if (values[0] > values[1]) {
            setValues([values[1], values[0]]) // Ensure minPrice is always less than maxPrice
        }
    }, [values, setValues])

    // Set the max price to be either `topPrice` or the previous max value
    const maxPrice = topPrice || values[1];

    return (
        <div className="widget widget-collapsible">
            <div
                className="widget-title"
                onClick={() => toggleCollapse('price')}
                style={{ cursor: 'pointer' }}>
                <button>Price</button>
                <span
                    className={`arrow-icon ${collapsed.price ? 'rotated' : ''}`}>
                    <IoIosArrowUp />
                </span>
            </div>
            {collapsed.price && (
                <div className="widget-body">
                    <p className="price-text">
                        Price Range:{' '}
                        <span className="price-min">৳ {values[0]}</span> -{' '}
                        <span className="price-max">৳ {maxPrice}</span>
                    </p>
                    <div className="range-container">
                        <Range
                            step={10}
                            min={0}
                            max={maxPrice} // Set the max price to topPrice or previous value
                            values={values}
                            onChange={debouncedSetValues} // Use debounced function here
                            renderTrack={({ props, children }) => (
                                <div {...props} className="range-track">
                                    <div
                                        className="range-active"
                                        style={{
                                            left: `${(values[0] / maxPrice) * 100}%`,
                                            right: `${100 - (values[1] / maxPrice) * 100}%`,
                                        }}
                                    />
                                    {children}
                                </div>
                            )}
                            renderThumb={({ props }) => (
                                <div {...props} className="range-thumb" />
                            )}
                        />
                    </div>
                    <div className="range-labels">
                        <span>৳ {values[0]}</span>
                        <span>৳ {values[1]}</span>
                    </div>
                </div>
            )}
        </div>
    )
}

export default PriceFilter
