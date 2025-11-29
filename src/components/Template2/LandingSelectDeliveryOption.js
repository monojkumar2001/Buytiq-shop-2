import React, { useState } from 'react'

const LandingSelectDeliveryOption = ({ setDeliveryCharge, shop }) => {
    const [settings, setSettings] = useState({
        deliveryOption: '',
    })

    const handleDeliveryChange = option => {
        setSettings(prev => ({
            ...prev,
            deliveryOption: option,
        }))

        // Set delivery charge based on selected option
        if (option === 'regular') {
            setDeliveryCharge(shop?.inside_dhaka || 0)
        } else if (option === 'specific') {
            setDeliveryCharge(shop?.outside_dhaka || 0)
        }
    }

    return (
        <div className="select-payment-option-wrapper">
            <h3>Select Delivery Option</h3>
            <div className="select-delivery-items">
                <div className="form-input-select">
                    <input
                        className="input-radio"
                        type="radio"
                        id="regular"
                        name="deliveryOption"
                        checked={settings.deliveryOption === 'regular'}
                        onChange={() => handleDeliveryChange('regular')}
                    />
                    <label htmlFor="regular">
                        Inside Dhaka ({shop?.country == 1 ? '৳' : '$'}{' '}
                        {shop?.inside_dhaka})
                    </label>
                </div>

                <div className="form-input-select">
                    <input
                        className="input-radio"
                        type="radio"
                        id="specific"
                        name="deliveryOption"
                        checked={settings.deliveryOption === 'specific'}
                        onChange={() => handleDeliveryChange('specific')}
                    />
                    <label htmlFor="specific">
                        Outside Dhaka ({shop?.country == 1 ? '৳' : '$'}{' '}
                        {shop?.outside_dhaka})
                    </label>
                </div>
            </div>
        </div>
    )
}

export default LandingSelectDeliveryOption
