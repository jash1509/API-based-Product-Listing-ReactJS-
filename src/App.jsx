import { useState, useEffect, useRef, useCallback } from 'react';
import { fetchProducts } from './api/productService';
import ProductList from './components/ProductList';
import CartDrawer from './components/CartDrawer';
import ProductDetailModal from './components/ProductDetailModal';
import CheckoutModal from './components/CheckoutModal';
import ToastContainer from './components/ToastContainer';
import { 
  ShoppingBag, 
  Search, 
  Heart, 
  ShoppingCart, 
  Truck, 
  RotateCcw, 
  Coins, 
  Lock, 
  BadgePercent,
  Clock,
  TrendingUp,
  Tag,
  X
} from 'lucide-react';
import './App.css';

function App() {
  // Catalog Data Fetch states
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Search & Navigation States
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [recentSearches, setRecentSearches] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('bb_recent_searches') || '[]');
    } catch { return []; }
  });
  const searchRef = useRef(null);

  // Wishlist State (with local storage hydration)
  const [wishlist, setWishlist] = useState(() => {
    try {
      const savedWishlist = localStorage.getItem('bb_wishlist');
      return savedWishlist ? JSON.parse(savedWishlist) : [];
    } catch (e) {
      console.error('Failed to parse wishlist from localStorage:', e);
      return [];
    }
  });

  // Cart States (with local storage hydration)
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem('bb_cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (e) {
      console.error('Failed to parse cart from localStorage:', e);
      return [];
    }
  });

  // UI Drawer & Modal States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeDetailProduct, setActiveDetailProduct] = useState(null);
  const [checkoutTotal, setCheckoutTotal] = useState(null);

  // Custom Toast State
  const [toasts, setToasts] = useState([]);

  // Sync cart changes to localStorage
  useEffect(() => {
    localStorage.setItem('bb_cart', JSON.stringify(cart));
  }, [cart]);

  // Sync wishlist changes to localStorage
  useEffect(() => {
    localStorage.setItem('bb_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Close suggestions on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Compute live suggestions from products
  const searchSuggestions = useCallback(() => {
    if (!searchQuery.trim() || searchQuery.length < 2) return [];
    const q = searchQuery.toLowerCase();
    return products
      .filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q))
      )
      .slice(0, 5);
  }, [searchQuery, products]);

  const suggestedCategories = useCallback(() => {
    if (!searchQuery.trim() || searchQuery.length < 2) return [];
    const q = searchQuery.toLowerCase();
    const cats = [...new Set(products.map(p => p.category))];
    return cats.filter(c => c.toLowerCase().includes(q)).slice(0, 3);
  }, [searchQuery, products]);

  const handleSearchSelect = (query) => {
    setSearchQuery(query);
    setShowSuggestions(false);
    // Save to recent searches
    const updated = [query, ...recentSearches.filter(r => r !== query)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('bb_recent_searches', JSON.stringify(updated));
  };

  const handleSearchSubmit = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      handleSearchSelect(searchQuery.trim());
    }
  };

  const clearRecentSearch = (term, e) => {
    e.stopPropagation();
    const updated = recentSearches.filter(r => r !== term);
    setRecentSearches(updated);
    localStorage.setItem('bb_recent_searches', JSON.stringify(updated));
  };

  // Load catalog products on mount
  useEffect(() => {
    fetchProducts()
      .then((data) => {
        if (Array.isArray(data)) {
          setProducts(data);
        } else {
          setProducts([]);
          setError('Received invalid data format from the store API.');
        }
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'An error occurred while fetching products.');
        setLoading(false);
      });
  }, []);

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    fetchProducts()
      .then((data) => {
        if (Array.isArray(data)) {
          setProducts(data);
        } else {
          setProducts([]);
          setError('Received invalid data format from the store API.');
        }
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'An error occurred while fetching products.');
        setLoading(false);
      });
  };

  // Toast notification dispatcher
  const addToast = (message, type = 'info') => {
    const id = Date.now() + Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    
    // Automatically dissolve after 3 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleAddToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    const stockLimit = product.stock !== undefined ? product.stock : 10;
    
    if (existing) {
      if (existing.quantity >= stockLimit) {
        addToast(`Cannot add more. Only ${stockLimit} items available in stock.`, 'warning');
        return;
      }
      addToast(`Increased "${product.title.slice(0, 20)}..." quantity in cart`, 'info');
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      if (stockLimit <= 0) {
        addToast(`Sorry, "${product.title.slice(0, 20)}..." is out of stock!`, 'danger');
        return;
      }
      addToast(`Added "${product.title.slice(0, 20)}..." to cart!`, 'success');
      setCart((prevCart) => [...prevCart, { ...product, quantity: 1 }]);
    }
  };

  const handleToggleWishlist = (product) => {
    const isWishlisted = wishlist.some((item) => item.id === product.id);
    if (isWishlisted) {
      setWishlist((prev) => prev.filter((item) => item.id !== product.id));
      addToast(`Removed "${product.title.slice(0, 20)}..." from Wishlist`, 'info');
    } else {
      setWishlist((prev) => [...prev, product]);
      addToast(`Added "${product.title.slice(0, 20)}..." to Wishlist!`, 'success');
    }
  };

  const handleUpdateQuantity = (id, quantity) => {
    if (quantity < 1) return;
    
    const existing = cart.find((item) => item.id === id);
    if (!existing) return;
    
    const originalProduct = products.find((p) => p.id === id);
    const stockLimit = originalProduct?.stock !== undefined ? originalProduct.stock : 10;
    
    if (quantity > stockLimit) {
      addToast(`Only ${stockLimit} items available in stock.`, 'warning');
      return;
    }
    
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (id) => {
    const item = cart.find((i) => i.id === id);
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
    if (item) {
      addToast(`Removed "${item.title.slice(0, 20)}..." from cart`, 'warning');
    }
  };

  const handleBuyNow = (product, isPreviewSwitch = false) => {
    if (isPreviewSwitch) {
      setActiveDetailProduct(product);
      return;
    }
    
    const stockLimit = product.stock !== undefined ? product.stock : 10;
    if (stockLimit <= 0) {
      addToast(`Sorry, "${product.title.slice(0, 20)}..." is out of stock!`, 'danger');
      return;
    }
    
    const existing = cart.find((item) => item.id === product.id);
    if (existing && existing.quantity >= stockLimit) {
      addToast(`Only ${stockLimit} items available in stock.`, 'warning');
      setCheckoutTotal(cart.reduce((acc, item) => acc + (item.price * item.quantity), 0));
      setActiveDetailProduct(null);
      return;
    }
    
    if (!existing) {
      setCart((prev) => [...prev, { ...product, quantity: 1 }]);
    }
    
    const subtotal = (existing ? cart : [...cart, { ...product, quantity: 1 }])
      .reduce((acc, item) => acc + (item.price * (item.id === product.id ? (existing?.quantity || 1) : item.quantity)), 0);
    
    setActiveDetailProduct(null);
    setCheckoutTotal(subtotal);
    addToast('Initiating express checkout', 'info');
  };

  const handleCheckoutSuccess = () => {
    setCart([]);
    localStorage.removeItem('bb_cart');
    addToast('Payment authorization successful! Thank you.', 'success');
  };

  const handleCheckout = (total) => {
    if (cart.length === 0) return;
    setCheckoutTotal(total);
    setIsCartOpen(false);
  };

  const totalCartQuantity = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="app-container">
      {/* Dynamic Toast Alerts Container */}
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      {/* BharatBazaar Navbar */}
      <nav className="app-navbar">
        <div className="nav-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="brand-logo-icon">
            <ShoppingBag size={24} />
          </div>
          <h1>
            <span className="brand-text-dark">Bharat</span>
            <span className="brand-text-orange">Bazaar</span>
          </h1>
        </div>

        <div className="nav-menu">
          <a href="#" className="menu-item">Home</a>
          <a href="#" className="menu-item active">Products</a>
          <a href="#" className="menu-item">Categories</a>
          <a href="#" className="menu-item">Deals</a>
          <a href="#" className="menu-item">About Us</a>
        </div>

        <div className="nav-search-bar" ref={searchRef}>
          <input
            type="text"
            placeholder="Search for products, brands and more..."
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setShowSuggestions(true); }}
            onFocus={() => setShowSuggestions(true)}
            onKeyDown={handleSearchSubmit}
            autoComplete="off"
          />
          <Search className="search-field-icon" size={18} />

          {/* Live Search Suggestions Dropdown */}
          {showSuggestions && (
            <div className="search-suggestions-dropdown">
              {/* Recent Searches */}
              {!searchQuery.trim() && recentSearches.length > 0 && (
                <div className="suggestions-section">
                  <div className="suggestions-section-label">
                    <Clock size={12} /> Recent Searches
                  </div>
                  {recentSearches.map((term) => (
                    <button
                      key={term}
                      className="suggestion-item suggestion-recent"
                      onClick={() => handleSearchSelect(term)}
                    >
                      <Clock size={14} className="suggestion-icon" />
                      <span>{term}</span>
                      <button
                        className="remove-recent-btn"
                        onClick={(e) => clearRecentSearch(term, e)}
                        aria-label="Remove"
                      >
                        <X size={12} />
                      </button>
                    </button>
                  ))}
                </div>
              )}

              {/* Trending categories when no query */}
              {!searchQuery.trim() && (
                <div className="suggestions-section">
                  <div className="suggestions-section-label">
                    <TrendingUp size={12} /> Popular Categories
                  </div>
                  {['Electronics', 'Fashion', 'Mobiles & Accessories', 'Beauty & Personal Care'].map(cat => (
                    <button
                      key={cat}
                      className="suggestion-item suggestion-category"
                      onClick={() => handleSearchSelect(cat)}
                    >
                      <Tag size={14} className="suggestion-icon" />
                      <span>{cat}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Live product matches */}
              {searchQuery.trim().length >= 2 && searchSuggestions().length > 0 && (
                <div className="suggestions-section">
                  <div className="suggestions-section-label">
                    <Search size={12} /> Products
                  </div>
                  {searchSuggestions().map((product) => (
                    <button
                      key={product.id}
                      className="suggestion-item suggestion-product"
                      onClick={() => { handleSearchSelect(product.title); onQuickView && setActiveDetailProduct(product); }}
                    >
                      <img src={product.image} alt={product.title} className="suggestion-product-img" />
                      <div className="suggestion-product-info">
                        <span className="suggestion-product-title">{product.title}</span>
                        <span className="suggestion-product-price">₹{product.price.toLocaleString()}</span>
                      </div>
                      <span className="suggestion-product-category">{product.category}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Category matches */}
              {searchQuery.trim().length >= 2 && suggestedCategories().length > 0 && (
                <div className="suggestions-section">
                  <div className="suggestions-section-label">
                    <Tag size={12} /> Categories
                  </div>
                  {suggestedCategories().map(cat => (
                    <button
                      key={cat}
                      className="suggestion-item suggestion-category"
                      onClick={() => handleSearchSelect(cat)}
                    >
                      <Tag size={14} className="suggestion-icon" />
                      <span>{cat}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* No results */}
              {searchQuery.trim().length >= 2 &&
                searchSuggestions().length === 0 &&
                suggestedCategories().length === 0 && (
                <div className="suggestions-no-results">
                  <Search size={20} />
                  <p>No results for <strong>"{searchQuery}"</strong></p>
                  <span>Try a different keyword</span>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="nav-actions">
          <button className="nav-wishlist-btn" aria-label="Wishlist">
            <div className="nav-icon-wrapper">
              <Heart size={20} />
              <span className="nav-badge">{wishlist.length}</span>
            </div>
            <span>Wishlist</span>
          </button>
          
          <button className="nav-cart-btn" onClick={() => setIsCartOpen(true)} aria-label="Cart">
            <div className="nav-icon-wrapper">
              <ShoppingCart size={20} />
              <span className="nav-badge">{totalCartQuantity}</span>
            </div>
            <span>Cart</span>
          </button>
        </div>
      </nav>

      {/* Main Catalog View */}
      <main>
        <ProductList
          products={products}
          loading={loading}
          error={error}
          searchQuery={searchQuery}
          wishlist={wishlist}
          onQuickView={(p) => setActiveDetailProduct(p)}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          onRetry={handleRetry}
        />
      </main>

      {/* Feature Banner Section right above footer */}
      <div className="feature-banner">
        <div className="feature-banner-grid">
          <div className="feature-item">
            <Truck size={32} className="feature-icon" />
            <div className="feature-text">
              <h4>Free Delivery</h4>
              <p>On orders above ₹499</p>
            </div>
          </div>
          <div className="feature-item">
            <RotateCcw size={32} className="feature-icon" />
            <div className="feature-text">
              <h4>7 Days Return</h4>
              <p>Easy returns & refunds</p>
            </div>
          </div>
          <div className="feature-item">
            <Coins size={32} className="feature-icon" />
            <div className="feature-text">
              <h4>Pay on Delivery</h4>
              <p>Cash on delivery available</p>
            </div>
          </div>
          <div className="feature-item">
            <Lock size={32} className="feature-icon" />
            <div className="feature-text">
              <h4>Secure Payments</h4>
              <p>100% secure checkout</p>
            </div>
          </div>
          <div className="feature-item">
            <BadgePercent size={32} className="feature-icon" />
            <div className="feature-text">
              <h4>Best Prices</h4>
              <p>Guaranteed best prices</p>
            </div>
          </div>
        </div>
      </div>

      {/* Cart Drawer Overlay */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={(total) => handleCheckout(total)}
      />

      {/* Product Detail Modal overlay */}
      {activeDetailProduct && (
        <ProductDetailModal
          product={activeDetailProduct}
          allProducts={products}
          wishlist={wishlist}
          onClose={() => setActiveDetailProduct(null)}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          onBuyNow={handleBuyNow}
        />
      )}

      {/* Checkout Transaction Modal overlay */}
      {checkoutTotal !== null && (
        <CheckoutModal
          total={checkoutTotal}
          onClose={() => setCheckoutTotal(null)}
          onCheckoutSuccess={handleCheckoutSuccess}
        />
      )}

      {/* Professional Light Footer */}
      <footer className="app-footer">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <h3 className="footer-brand-title">BharatBazaar</h3>
            <p className="footer-brand-desc">
              Your premier storefront for daily electronics, fashion, home essentials, and skincare products. 
              Delivering convenience to your doorstep.
            </p>
          </div>

          <div className="footer-col">
            <h3>Shop Categories</h3>
            <ul>
              <li><a onClick={() => setSearchQuery('')}>All Products</a></li>
              <li><a onClick={() => setSearchQuery('Fashion')}>Fashion</a></li>
              <li><a onClick={() => setSearchQuery('Electronics')}>Electronics</a></li>
              <li><a onClick={() => setSearchQuery('Home & Kitchen')}>Home & Kitchen</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Support & Info</h3>
            <ul>
              <li><a>Terms of Service</a></li>
              <li><a>Privacy Policy</a></li>
              <li><a>Refund Guidelines</a></li>
              <li><a>Secure Checkout</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Secure Shopping</h3>
            <p className="footer-brand-desc">
              Equipped with secure transaction simulations and encryption methods.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 BharatBazaar Storefront. Built with React & Vite. All rights reserved.</p>
          <div className="footer-payments">
            <span>Visa • Mastercard • RuPay • Secure Gateway</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
