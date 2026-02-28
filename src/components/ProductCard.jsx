function ProductCard({ product, onAddToCart }) {
    //here in productcard {product,onAddToCart} are props right
    return (
        <div className="product-card">
            <div className="product-image">
                📦
            </div>
            <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">
                    {product.description || 'No description available'}
                </p>
                <div className="product-footer">
                    <span className="product-price">
                        ${product.price?.toFixed(2) || '0.00'}
                    </span>
                    <button
                        className="add-to-cart"
                        onClick={() => onAddToCart(product)}
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProductCard;
