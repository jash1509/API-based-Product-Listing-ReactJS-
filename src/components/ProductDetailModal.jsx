import { useEffect, useRef } from 'react';
import { X, ShoppingCart, CreditCard, Star } from 'lucide-react';
import './ProductDetailModal.css';

const ProductDetailModal = ({ product, allProducts, onClose, onAddToCart, onBuyNow }) => {
  const modalRef = useRef();

  // Close modal when clicking outside content
  const handleOverlayClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      onClose();
    }
  };

  // Close modal when hitting ESC
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!product) return null;

  // Find related products (same category, excluding current product)
  const relatedProducts = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  // Helper to render stars
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} className="star-filled" size={16} fill="currentColor" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<Star key={i} className="star-half" size={16} fill="currentColor" />);
      } else {
        stars.push(<Star key={i} className="star-empty" size={16} />);
      }
    }
    return stars;
  };

  return (
    <div className="detail-modal-overlay animate-fade-in" onClick={handleOverlayClick}>
      <div className="detail-modal-container animate-slide-up" ref={modalRef}>
        <button className="detail-modal-close" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div className="detail-modal-grid">
          {/* Product Image Section */}
          <div className="detail-image-section">
            <div className="detail-image-wrapper">
              <img src={product.image} alt={product.title} className="detail-image" />
            </div>
          </div>

          {/* Product Information Section */}
          <div className="detail-info-section">
            <span className="detail-category">{product.category}</span>
            <h2 className="detail-title">{product.title}</h2>

            <div className="detail-rating-row">
              <div className="detail-stars">
                {renderStars(product.rating?.rate || 0)}
              </div>
              <span className="detail-rating-text">
                {product.rating?.rate || 0} / 5 ({product.rating?.count || 0} reviews)
              </span>
            </div>

            <div className="detail-price">
              ₹{product.price.toLocaleString('en-IN')}
            </div>

            {product.stock !== undefined && (
              <div className="detail-stock-status">
                <span className={`detail-stock-badge ${product.stock === 0 ? 'out' : product.stock <= 3 ? 'low' : 'in'}`}>
                  {product.stock === 0 ? 'Out of Stock' : product.stock <= 3 ? `Only ${product.stock} items left in stock!` : `In Stock: ${product.stock} available`}
                </span>
                {product.stock > 0 && (
                  <div className="detail-stock-progress-bar">
                    <div 
                      className={`detail-stock-progress-fill ${product.stock <= 3 ? 'low' : 'in'}`} 
                      style={{ width: `${Math.min((product.stock / 15) * 100, 100)}%` }}
                    ></div>
                  </div>
                )}
              </div>
            )}

            <div className="detail-description-box">
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>

            <div className="detail-actions">
              <button 
                className="btn-add-cart" 
                onClick={() => product.stock > 0 && onAddToCart(product)}
                disabled={product.stock === 0}
              >
                <ShoppingCart size={18} />
                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
              <button 
                className="btn-buy-now" 
                onClick={() => product.stock > 0 && onBuyNow(product)}
                disabled={product.stock === 0}
              >
                <CreditCard size={18} />
                {product.stock === 0 ? 'Sold Out' : 'Buy Now'}
              </button>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="related-section">
            <h3 className="related-heading">You May Also Like</h3>
            <div className="related-grid">
              {relatedProducts.map((p) => (
                <div 
                  key={p.id} 
                  className="related-item-card"
                  onClick={() => {
                    // Update state in parent or just trigger callback if passed,
                    // but for simplicity we trigger a custom switch event or trigger the existing detail view
                    // Let's call standard handlers (switching the detail view active product).
                    onBuyNow(p, true); // True flag signals preview switch
                  }}
                >
                  <div className="related-image-wrapper">
                    <img src={p.image} alt={p.title} />
                  </div>
                  <div className="related-item-info">
                    <h4 className="related-item-title">{p.title}</h4>
                    <span className="related-item-price">
                      ₹{p.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailModal;
