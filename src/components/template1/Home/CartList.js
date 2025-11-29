import { useState } from 'react'
import { FiTrash } from 'react-icons/fi'

const CartList = () => {
    const [cartItems, setCartItems] = useState([
        {
            id: 1,
            name: 'monoj',
            price: 24,
            quantity: 1,
            img: '/assets/images/product/product-1.png',
        },
    ])

    const updateQuantity = (id, amount) => {
        setCartItems(prev =>
            prev.map(item =>
                item.id === id
                    ? { ...item, quantity: Math.max(1, item.quantity + amount) }
                    : item,
            ),
        )
    }

    const removeItem = id => {
        setCartItems(cartItems.filter(item => item.id !== id))
    }

    const handleAddMoreItems = () => {
        // Logic for adding more items (open modal, navigate to product page, etc.)
        console.log('Add more items clicked')
    }

    const handleImageError = e => {
        e.target.src = '/assets/images/product/default-image.png' // Fallback image
    }

    return (
        <>
            <div className="form-input-wrapper">
                <div className="form-input-header">
                    <h2>Cart</h2>
                </div>
                <div className="form-input-body">
                    {cartItems.length > 0 ? (
                        <div className="cart-items">
                            {cartItems.map(item => (
                                <div key={item.id} className="cart-item">
                                    <img
                                        src={item.img}
                                        alt={item.name}
                                        className="qr-code"
                                        onError={handleImageError}
                                    />
                                    <div className="cart-info">
                                        <p className="cart-item-name">
                                            {item.name}
                                        </p>
                                        <p className="cart-item-price">
                                            BDT {item.price * item.quantity}
                                        </p>
                                    </div>
                                    <div className="cart-quantity">
                                        <button
                                            onClick={() =>
                                                updateQuantity(item.id, -1)
                                            }
                                            className="quantity-btn">
                                            −
                                        </button>
                                        <span className="quantity-value">
                                            {item.quantity}
                                        </span>
                                        <button
                                            onClick={() =>
                                                updateQuantity(item.id, 1)
                                            }
                                            className="quantity-btn">
                                            +
                                        </button>
                                    </div>
                                    <button
                                        onClick={() => removeItem(item.id)}
                                        className="cart-remove">
                                        <FiTrash size={18} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="cart-empty">Your cart is empty</p>
                    )}
                    <button
                        className="cart-add-more"
                        onClick={handleAddMoreItems}>
                        + Add more items
                    </button>
                </div>
            </div>
        </>
    )
}

export default CartList
