# BharatBazaar 🛍️

[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=flat&logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?style=flat&logo=vite)](https://vitejs.dev)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

BharatBazaar is a premium, immersive e-commerce storefront showcasing advanced state management, interactive user workflows, responsive interface layout design, and real-time form validation. Built with React 19 and Vite, it delivers a realistic shopping experience complete with a smart search suggestions system, product catalog controls, a persistence-enabled cart, interactive promo code verification, a detailed quick-view overlay, and simulated checkout flows—all styled with a warm light-theme and vibrant orange accents.

---

## ✨ Key Features

- **🛍️ Modern Light-Theme UI**: Tailored using custom HSL CSS color variables, smooth micro-animations, card hover scales, and clean, high-contrast borders for an elegant aesthetic.
- **🔍 Smart Search with Live Suggestions**:
  - Auto-complete dropdown that appears as you type (2+ characters).
  - Live matching product results with thumbnail image, title, price, and category badge.
  - Matching category shortcuts for fast filtering.
  - **Recent Searches** history stored in `localStorage` with individual remove buttons.
  - **Popular Categories** displayed when the search bar is focused but empty.
  - "No results" fallback state for unmatched queries.
  - Closes on outside click; Enter key submits and saves search to history.
- **🔍 Advanced Catalog Filtering**:
  - Live search filtering by title, description, or category.
  - Dynamically sorted grids (Popularity, Price: Low to High, Price: High to Low, Average Rating).
  - Sidebar category quick tabs (*All Categories, Mobiles & Accessories, Home & Kitchen, Fashion, Beauty & Personal Care, Electronics, Books & Stationery, Sports & Fitness*).
  - Interactive price range slider with manual minimum/maximum range input boxes.
  - Star-rating filter checkboxes (4 stars & above, 3 stars & above, etc.).
- **🛒 Persistent Shopping Cart Drawer**:
  - Smooth slide-in cart drawer overlay.
  - Quantity increment/decrement controls with stock limit safety validation.
  - Promo code discounts validation engine (e.g., enter `LUXE15` for 15% off or `FIRST10` for 10% off).
  - Cart item data synchronization persisting in `localStorage` across page reloads.
- **💳 Multi-Method Checkout Simulation**:
  - Form validation with real-time feedback (names, emails, addresses, postal codes).
  - Multiple simulated payment channels:
    - **Card**: Credit/Debit details with formatting masks (auto-spaced 16-digit card number, MM/YY expiry slash, CVV length rules).
    - **UPI**: Instant VPA format validation (`user@bank`).
    - **Netbanking**: Dropdown selector supporting major banks.
  - Interactive processing state spinner (network delay simulator) leading to a transaction receipt modal containing a unique transaction ID.
- **🔍 Immersive Product Quick-View Modals**:
  - Pop-up overlay detailing descriptions, stock levels, rating metrics, and a dynamic "Related Products" recommendation shelf.
- **⚡ Skeleton Loader Shimmers**:
  - Placeholder blocks that render during content loading phases to eliminate Cumulative Layout Shift (CLS).
- **🔔 Toast Alert Dispatcher**:
  - Self-clearing notification toast queue displaying tailored feedback colors (success, warnings, danger alerts).
- **🖼️ Resilient Image Handling**:
  - `onError` fallback on all product cards — gracefully replaces broken images with a styled placeholder instead of the browser's broken image icon.

---

## 🛠️ Tech Stack & Architecture

- **Core**: React 19 (Functional Components, Hooks: `useState`, `useEffect`, `useMemo`, `useRef`, `useCallback`, State Lifting)
- **Build Tool**: Vite 8
- **Icons**: Lucide React
- **Styling**: Vanilla CSS (Custom properties/variables, CSS Keyframe Animations)
- **Data Source**: Static local JSON API (`/public/products.json`) populated with curated Indian market items (Electronics, Fashion, Books, Kitchen, Beauty, etc.)

### Directory Structure

```
├── public
│   ├── products.json           # Catalog dataset (12 curated products)
│   └── icons.svg               # SVG icons asset
├── src
│   ├── api
│   │   └── productService.js    # Data fetcher logic
│   ├── components
│   │   ├── CartDrawer.jsx       # Cart overlay & promo actions
│   │   ├── CartDrawer.css
│   │   ├── CheckoutModal.jsx    # Shipping fields & payment method forms
│   │   ├── CheckoutModal.css
│   │   ├── ProductCard.jsx      # Grid item cards with image fallback
│   │   ├── ProductCard.css
│   │   ├── ProductDetailModal.jsx # Recommendation carousel & specs view
│   │   ├── ProductDetailModal.css
│   │   ├── ProductList.jsx      # Sidebar filters, sorting controls & grid
│   │   ├── ProductList.css
│   │   ├── SkeletonLoader.jsx   # Catalog layout wireframe shimmers
│   │   ├── SkeletonLoader.css
│   │   ├── ToastContainer.jsx   # Action alert queue
│   │   └── ToastContainer.css
│   ├── App.jsx                  # Main coordinator: navbar, search suggestions, state hydration
│   ├── App.css                  # Navbar, search dropdown, banners & footer styling
│   ├── index.css                # Global styles & layout animations
│   └── main.jsx                 # Entry root mounting
├── index.html                   # HTML entry template
└── package.json                 # Project dependencies & scripts
```

---

## 🚀 Getting Started

To run BharatBazaar locally on your machine, follow these steps:

### Prerequisites

Ensure you have **Node.js** (v18.0 or higher) and **npm** installed.

### Installation & Run

1. **Clone the repository:**
   ```bash
   git clone https://github.com/jash1509/API-based-Product-Listing-ReactJS-.git
   ```

2. **Navigate into the project directory:**
   ```bash
   cd API-based-Product-Listing-ReactJS-
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Launch development server:**
   ```bash
   npm run dev
   ```

5. **Open local preview:**
   Go to `http://localhost:5173` (or the port specified in your terminal) in your browser.

---

## 📂 Build and Deployment

### Production Build

To compile a production-ready, minified bundle:
```bash
npm run build
```
The output files will be generated in the `dist/` directory, ready to upload to hosting platforms like **Vercel**, **Netlify**, or **GitHub Pages**.

---

## 💎 Portfolio Presentation Highlights

If you are showcasing this project in interview panels or portfolio reviews, emphasize these details:
1. **Smart Search UX**: The live suggestions dropdown demonstrates real-world typeahead UX — matching products, categories, and persisting recent searches in `localStorage`, all wired with `useCallback` for efficient re-computation.
2. **Efficient State Synchronization**: Hydrating cart and wishlist arrays from `localStorage` on init, coupled with automated `useEffect` triggers for writing updates back asynchronously.
3. **Layout Stability (UX)**: Skeleton shimmer grids match the exact aspect ratio of ready cards to avoid Cumulative Layout Shift (CLS).
4. **Advanced Input Validation & Masking**: The credit card field automatically inserts spaces, exp dates insert `/` dynamically, and the UPI field validates VPAs, demonstrating real-world transaction flow control.
5. **Performance Tuning**: Using React's `useMemo` and `useCallback` hooks for combining category tabs, search queries, ratings, and price range filters into a single efficient computation step.
6. **Resilient UI**: `onError` image fallbacks ensure no broken image icons appear in production — a professional touch often overlooked in junior projects.
