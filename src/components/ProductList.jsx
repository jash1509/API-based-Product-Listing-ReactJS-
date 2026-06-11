import { useState, useMemo } from 'react';
import ProductCard from './ProductCard';
import SkeletonLoader from './SkeletonLoader';
import { ArrowUpDown, RefreshCw, XCircle, Star } from 'lucide-react';
import './ProductList.css';

const ProductList = ({ 
  products, 
  loading, 
  error, 
  searchQuery, 
  wishlist,
  onQuickView, 
  onAddToCart,
  onToggleWishlist,
  onRetry
}) => {
  // Filters state
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('popularity');
  
  // Price state: range slider and inputs
  const [minPriceInput, setMinPriceInput] = useState(0);
  const [maxPriceInput, setMaxPriceInput] = useState(50000);
  const [appliedMinPrice, setAppliedMinPrice] = useState(0);
  const [appliedMaxPrice, setAppliedMaxPrice] = useState(50000);

  // Rating state: 0 = all ratings, 4 = 4 stars & above, etc.
  const [selectedRating, setSelectedRating] = useState(0);

  // Pagination page state
  const [activePage, setActivePage] = useState(1);

  // Hardcoded sidebar categories to match mockup
  const sidebarCategories = [
    { id: 'All', label: 'All Categories' },
    { id: 'Mobiles & Accessories', label: 'Mobiles & Accessories' },
    { id: 'Home & Kitchen', label: 'Home & Kitchen' },
    { id: 'Fashion', label: 'Fashion' },
    { id: 'Beauty & Personal Care', label: 'Beauty & Personal Care' },
    { id: 'Electronics', label: 'Electronics' },
    { id: 'Books & Stationery', label: 'Books & Stationery' },
    { id: 'Sports & Fitness', label: 'Sports & Fitness' }
  ];

  const handleApplyPrice = (e) => {
    e.preventDefault();
    setAppliedMinPrice(Number(minPriceInput));
    setAppliedMaxPrice(Number(maxPriceInput));
  };

  const handleRatingCheckbox = (rating) => {
    setSelectedRating(prev => prev === rating ? 0 : rating);
  };

  // Filter and sort items
  const processedProducts = useMemo(() => {
    if (!products || !Array.isArray(products)) return [];
    let result = [...products];

    // Category Filter
    if (selectedCategory !== 'All') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Search Query Filter
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) => 
          (p.title && p.title.toLowerCase().includes(query)) || 
          (p.description && p.description.toLowerCase().includes(query)) || 
          (p.category && p.category.toLowerCase().includes(query))
      );
    }

    // Price Filter
    result = result.filter((p) => p.price >= appliedMinPrice && p.price <= appliedMaxPrice);

    // Rating Filter
    if (selectedRating > 0) {
      result = result.filter((p) => (p.rating?.rate || 0) >= selectedRating);
    }

    // Sorting
    if (sortBy === 'popularity') {
      result.sort((a, b) => (b.rating?.count || 0) - (a.rating?.count || 0));
    } else if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
    }

    return result;
  }, [products, selectedCategory, searchQuery, sortBy, appliedMinPrice, appliedMaxPrice, selectedRating]);

  // Clean filters
  const clearFilters = () => {
    setSelectedCategory('All');
    setSortBy('popularity');
    setMinPriceInput(0);
    setMaxPriceInput(50000);
    setAppliedMinPrice(0);
    setAppliedMaxPrice(50000);
    setSelectedRating(0);
  };

  if (loading) {
    return <SkeletonLoader />;
  }

  if (error) {
    return (
      <div className="error-container animate-fade-in">
        <XCircle className="error-icon" size={48} />
        <h2>Unable to load catalog</h2>
        <p>{error}</p>
        <div className="error-actions">
          <button onClick={onRetry} className="retry-btn">
            <RefreshCw size={16} />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Handle pagination display
  const paginatedProducts = activePage === 1 ? processedProducts : [];

  return (
    <div className="catalog-container">
      {/* Breadcrumbs Header */}
      <div className="catalog-header">
        <div className="header-left">
          <h2>Products</h2>
          <div className="breadcrumbs">
            <span>Home</span>
            <span className="separator">&gt;</span>
            <span className="current">Products</span>
          </div>
          <div className="products-count">
            Showing {processedProducts.length} products
          </div>
        </div>
        
        <div className="header-right">
          <div className="sort-wrapper">
            <span className="sort-label">Sort by:</span>
            <div className="sort-select-container">
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)} 
                className="sort-select"
              >
                <option value="popularity">Popularity</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Average Rating</option>
              </select>
              <ArrowUpDown className="sort-caret" size={14} />
            </div>
          </div>
        </div>
      </div>

      <div className="catalog-body">
        {/* Left Sidebar Filter Section */}
        <aside className="catalog-sidebar">
          {/* Categories Card */}
          <div className="sidebar-card">
            <h3 className="sidebar-title">Categories</h3>
            <div className="categories-list">
              {sidebarCategories.map((category) => (
                <button
                  key={category.id}
                  className={`category-list-item ${selectedCategory === category.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Card */}
          <div className="sidebar-card">
            <h3 className="sidebar-title">Price Range</h3>
            <form onSubmit={handleApplyPrice} className="price-filter-form">
              {/* Dual price inputs */}
              <div className="price-inputs-row">
                <div className="price-input-box">
                  <span>₹</span>
                  <input
                    type="number"
                    value={minPriceInput}
                    onChange={(e) => setMinPriceInput(e.target.value)}
                    min="0"
                    placeholder="Min"
                  />
                </div>
                <div className="price-input-box">
                  <span>₹</span>
                  <input
                    type="number"
                    value={maxPriceInput}
                    onChange={(e) => setMaxPriceInput(e.target.value)}
                    min="0"
                    placeholder="Max"
                  />
                </div>
              </div>

              {/* Range Slider for visual interaction */}
              <div className="range-slider-wrapper">
                <input
                  type="range"
                  min="0"
                  max="50000"
                  step="500"
                  value={maxPriceInput}
                  onChange={(e) => setMaxPriceInput(e.target.value)}
                  className="sidebar-price-slider"
                  style={{
                    background: `linear-gradient(to right, var(--primary) ${(maxPriceInput / 50000) * 100}%, #e9ecef ${(maxPriceInput / 50000) * 100}%)`
                  }}
                />
              </div>

              <button type="submit" className="price-apply-btn">
                Apply
              </button>
            </form>
          </div>

          {/* Customer Rating Card */}
          <div className="sidebar-card">
            <h3 className="sidebar-title">Customer Rating</h3>
            <div className="ratings-filter-list">
              {[4, 3, 2, 1, 0].map((stars) => {
                const label = stars === 0 ? "All ratings" : `${stars} & above`;
                return (
                  <label key={stars} className="rating-checkbox-row">
                    <input
                      type="checkbox"
                      checked={selectedRating === stars}
                      onChange={() => handleRatingCheckbox(stars)}
                      className="rating-checkbox"
                    />
                    <span className="custom-checkbox"></span>
                    <div className="stars-row">
                      {[1, 2, 3, 4, 5].map((index) => (
                        <Star 
                          key={index} 
                          className="rating-star-icon"
                          size={14}
                          fill={index <= stars ? "#ff7a00" : "none"}
                          stroke={index <= stars ? "#ff7a00" : "#ccc"}
                        />
                      ))}
                      {stars > 0 && <span className="rating-label">& above</span>}
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right Catalog Products Section */}
        <section className="catalog-products-content">
          {processedProducts.length === 0 ? (
            <div className="empty-results-view animate-fade-in">
              <XCircle size={48} className="empty-icon" />
              <h3>No products match your criteria</h3>
              <p>Try clearing active filters or searching for something else.</p>
              <button className="reset-filters-btn" onClick={clearFilters}>
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              {/* Product Grid */}
              <div className="product-grid animate-fade-in">
                {paginatedProducts.map((product) => {
                  const isWishlisted = wishlist.some((item) => item.id === product.id);
                  return (
                    <ProductCard 
                      key={product.id} 
                      product={product}
                      isWishlisted={isWishlisted}
                      onQuickView={onQuickView} 
                      onAddToCart={onAddToCart} 
                      onToggleWishlist={onToggleWishlist}
                    />
                  );
                })}
                {activePage === 2 && (
                  <div className="empty-results-view" style={{ gridColumn: "1 / -1" }}>
                    <p>No products on Page 2. Try Page 1.</p>
                  </div>
                )}
              </div>

              {/* Centered Pagination */}
              <div className="pagination">
                <button 
                  className={`page-btn ${activePage === 1 ? 'active' : ''}`}
                  onClick={() => setActivePage(1)}
                >
                  1
                </button>
                <button 
                  className={`page-btn ${activePage === 2 ? 'active' : ''}`}
                  onClick={() => setActivePage(2)}
                >
                  2
                </button>
                <button 
                  className="page-btn arrow-btn"
                  onClick={() => setActivePage(prev => prev === 1 ? 2 : 1)}
                  aria-label="Next page"
                >
                  &gt;
                </button>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
};

export default ProductList;
