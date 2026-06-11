import { useState, useEffect, useRef } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, Tag } from 'lucide-react';
import './CartDrawer.css';

const CartDrawer = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onCheckout }) => {
  const drawerRef = useRef();
  
  // Coupon states
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [couponError, setCouponError] = useState('');

  // Close drawer if clicking outside the drawer contents
  const handleOverlayClick = (e) => {
    if (drawerRef.current && !drawerRef.current.contains(e.target)) {
      onClose();
    }
  };

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Calculate pricing subtotal
  const subtotalInINR = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  // Available coupons: LUXE15 (15% off), FIRST10 (10% off)
  const applyCoupon = (e) => {
    e.preventDefault();
    setCouponError('');
    
    const code = couponCode.toUpperCase().trim();
    if (code === 'LUXE15') {
      setDiscount(0.15);
      setAppliedCoupon('LUXE15');
      setCouponCode('');
    } else if (code === 'FIRST10') {
      setDiscount(0.10);
      setAppliedCoupon('FIRST10');
      setCouponCode('');
    } else if (code === '') {
      setCouponError('Please enter a coupon code.');
    } else {
      setCouponError('Invalid coupon code. Try LUXE15 or FIRST10');
    }
  };

  const removeCoupon = () => {
    setDiscount(0);
    setAppliedCoupon('');
  };

  const discountAmount = subtotalInINR * discount;
  const shipping = subtotalInINR > 5000 || subtotalInINR === 0 ? 0 : 250;
  const total = subtotalInINR - discountAmount + shipping;

  if (!isOpen) return null;

  return (
    <div className="cart-overlay animate-fade-in" onClick={handleOverlayClick}>
      <div className="cart-drawer-container animate-slide-in" ref={drawerRef}>
        
        {/* Drawer Header */}
        <div className="cart-drawer-header">
          <div className="header-title">
            <ShoppingBag size={20} className="primary-color-text" />
            <h2>Shopping Cart</h2>
            <span className="cart-badge-count">{cartItems.length}</span>
          </div>
          <button className="cart-drawer-close" onClick={onClose} aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="cart-drawer-body">
          {cartItems.length === 0 ? (
            <div className="cart-empty-state">
              <ShoppingBag size={64} className="empty-cart-icon" />
              <h3>Your cart is empty</h3>
              <p>Explore our premium collection and add items to your cart.</p>
              <button className="start-shopping-btn" onClick={onClose}>
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="cart-items-list">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item-card">
                  <div className="cart-item-image-wrapper">
                    <img src={item.image} alt={item.title} />
                  </div>
                  
                  <div className="cart-item-info">
                    <span className="cart-item-category">{item.category}</span>
                    <h4 className="cart-item-title">{item.title}</h4>
                    <span className="cart-item-price">
                      ₹{item.price.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                    {item.stock !== undefined && item.quantity >= item.stock && (
                      <span className="cart-item-stock-warning">
                        Limit reached ({item.stock} available)
                      </span>
                    )}

                    {/* Quantity Selector & Remove Actions */}
                    <div className="cart-item-actions">
                      <div className="quantity-selector">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="quantity-num">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          disabled={item.quantity >= (item.stock !== undefined ? item.stock : 10)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <button 
                        className="cart-item-delete"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label="Remove item"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer (Price Calculations & Checkout) */}
        {cartItems.length > 0 && (
          <div className="cart-drawer-footer">
            
            {/* Promo Code Input */}
            <form onSubmit={applyCoupon} className="coupon-form">
              <div className="coupon-input-wrapper">
                <Tag size={16} className="coupon-tag-icon" />
                <input
                  type="text"
                  placeholder="Promo Code (LUXE15, FIRST10)"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                />
                <button type="submit">Apply</button>
              </div>
              {couponError && <span className="coupon-error-text">{couponError}</span>}
              {appliedCoupon && (
                <div className="applied-coupon-pill">
                  <span>Active: <strong>{appliedCoupon}</strong> ({(discount * 100)}% Off)</span>
                  <button type="button" onClick={removeCoupon} aria-label="Remove coupon">
                    <X size={12} />
                  </button>
                </div>
              )}
            </form>

            {/* Calculations Breakdown */}
            <div className="cart-summary">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{subtotalInINR.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
              </div>
              {discount > 0 && (
                <div className="summary-row discount">
                  <span>Discount ({appliedCoupon})</span>
                  <span>- ₹{discountAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
              )}
              <div className="summary-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? <span className="free-text">FREE</span> : `₹${shipping.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`}</span>
              </div>
              {shipping > 0 && (
                <p className="shipping-hint">Add ₹{(5000 - subtotalInINR).toLocaleString('en-IN', { maximumFractionDigits: 0 })} more for FREE shipping</p>
              )}
              
              <div className="summary-row total-row">
                <span>Total</span>
                <span>₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
              </div>
            </div>

            {/* Checkout Action Button */}
            <button className="cart-checkout-btn" onClick={() => onCheckout(total)}>
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
