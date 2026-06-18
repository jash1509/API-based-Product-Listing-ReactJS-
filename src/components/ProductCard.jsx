import { Heart, ShoppingCart, Star } from 'lucide-react';
import './ProductCard.css';

const ProductCard = ({ product, isWishlisted, onQuickView, onAddToCart, onToggleWishlist }) => {
  // Render five rating stars
  const renderStars = (rate = 0) => {
    const stars = [];
    const roundedRate = Math.round(rate);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star 
          key={i} 
          size={13} 
          fill={i <= roundedRate ? "#ff7a00" : "none"} 
          stroke={i <= roundedRate ? "#ff7a00" : "#ccc"} 
          className="card-star-icon"
        />
      );
    }
    return stars;
  };

  return (
    <div className="product-card animate-fade-in">
      {/* Wishlist Heart Icon Toggle Button */}
      <button 
        className={`card-wishlist-btn ${isWishlisted ? 'wishlisted' : ''}`}
        onClick={() => onToggleWishlist && onToggleWishlist(product)}
        aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
      >
        <Heart 
          size={16} 
          fill={isWishlisted ? "#e60000" : "none"} 
          stroke={isWishlisted ? "#e60000" : "#555555"} 
        />
      </button>

      {/* Product Image Section */}
      <div className="product-image-container" onClick={() => onQuickView(product)}>
        <img 
          src={product.image} 
          alt={product.title} 
          className="product-image" 
          loading="lazy"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.parentNode.classList.add('image-error');
          }}
        />
      </div>

      {/* Product Info Section */}
      <div className="product-info">
        <h3 className="product-title" onClick={() => onQuickView(product)}>
          {product.title}
        </h3>
        
        {/* Stars Rating and Rating Count */}
        <div className="product-rating-row">
          <div className="card-stars">
            {renderStars(product.rating?.rate)}
          </div>
          <span className="rating-count">
            ({product.rating?.count?.toLocaleString() || 0})
          </span>
        </div>

        {/* Pricing Layout */}
        <div className="product-price-row">
          <span className="product-price">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          {product.originalPrice && (
            <>
              <span className="product-original-price">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
              <span className="product-discount">
                {product.discountPercent}% OFF
              </span>
            </>
          )}
        </div>

        {/* Add to Cart Button */}
        <button 
          className="card-add-to-cart-btn"
          onClick={() => onAddToCart(product)}
          aria-label="Add to cart"
        >
          <ShoppingCart size={15} />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
