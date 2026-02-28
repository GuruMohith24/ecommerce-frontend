function Cart({ items, onUpdateQuantity, onRemove, onClose, onCheckout }) {
    const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return (
        <>
            <div className="cart-overlay" onClick={onClose} />
            <div className="cart-sidebar">
                <div className="cart-header">
                    <h2>🛒 Your Cart</h2>
                    <button className="close-cart" onClick={onClose}>✕</button>
                </div>

                <div className="cart-items">
                    {items.length === 0 ? (
                        <div className="empty-cart">
                            <p>Your cart is empty</p>
                        </div>
                    ) : (
                        items.map(item => (
                            <div key={item.id} className="cart-item">
                                <div className="cart-item-image">📦</div>
                                <div className="cart-item-details">
                                    <div className="cart-item-name">{item.name}</div>
                                    <div className="cart-item-price">${item.price?.toFixed(2)}</div>
                                    <div className="cart-item-quantity">
                                        <button
                                            className="quantity-btn"
                                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                        >
                                            -
                                        </button>
                                        <span>{item.quantity}</span>
                                        <button
                                            className="quantity-btn"
                                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                        >
                                            +
                                        </button>
                                        <button
                                            className="remove-item"
                                            onClick={() => onRemove(item.id)}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {items.length > 0 && (
                    <div className="cart-footer">
                        <div className="cart-total">
                            <span>Total:</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                        <button className="checkout-btn" onClick={onCheckout}>
                            Checkout
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}

export default Cart;
