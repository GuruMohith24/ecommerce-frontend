function Header({ cartItemCount, onCartClick }) {
    return (
        <header className="header">
            <div className="container header-content">
                <a href="/" className="logo">🛍️ ShopHub</a>
                <button className="cart-button" onClick={onCartClick}>
                    🛒 Cart
                    {cartItemCount > 0 && (
                        <span className="cart-count">{cartItemCount}</span>
                    )}
                </button>
            </div>
        </header>
    );
}

export default Header;
