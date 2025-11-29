import React from 'react'
const LayoutModal = ({ isOpen, onClose, children }) => {
    const handleOverlayClick = e => {
        if (e.target.classList.contains('model-overlay')) {
            onClose() 
        }
    }
    return (
        <>
            {isOpen && (
                <div className="model-overlay" onClick={handleOverlayClick}>
                    <div className="model">{children}</div>
                </div>
            )}
        </>
    )
}

export default LayoutModal
