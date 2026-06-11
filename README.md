# BharatBazaar 🛍️

[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=flat&logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?style=flat&logo=vite)](https://vitejs.dev)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

BharatBazaar is a premium, immersive e-commerce storefront showcasing advanced state management, interactive user workflows, responsive interface layout design, and real-time form validation. Built with React 19 and Vite, it delivers a realistic shopping experience complete with product catalog controls, a persistence-enabled cart, interactive promo code verification, a detailed quick-view overlay, and simulated checkout flows—all styled with a warm light-theme and vibrant orange accents.

---

## ✨ Key Features

- **🛍️ Modern Light-Theme UI**: Tailored using custom HSL CSS color variables, smooth micro-animations, card hover scales, and clean, high-contrast borders for an elegant aesthetic.
- **🔍 Advanced Catalog Filtering & Search**:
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
  - Pop-up overlay details detailing descriptions, stock levels, rating metrics, and a dynamic "Related Products" recommendation shelf.
- **⚡ Skeleton Loader Shimmers**:
  - Designed placeholder blocks that render during content loading phases to eliminate Layout Cumulative Shift (CLS).
- **🔔 Toast Alert Dispatcher**:
  - Self-clearing notification toast queue displaying tailored feedback colors (success, warnings, danger alerts).

---

## 🛠️ Tech Stack & Architecture

- **Core**: React 19 (Functional Components, Hooks like `useState`, `useEffect`, `useMemo`, `useRef`, State Lifting)
- **Build Tool**: Vite 8
- **Icons**: Lucide React
- **Styling**: Vanilla CSS (Custom properties/variables, CSS Keyframe Animations)
- **Data Source**: Static local JSON API (`/public/products.json`) populated with curated items (Electronics, Fashion, Books, Kitchen, Beauty, etc.) mimicking mock structures.

### Directory Structure

```
├── public
│   ├── products.json           # Catalog dataset
│   └── icons.svg               # SVG icons asset
├── src
│   ├── api
│   │   └── productService.js    # Data fetcher logic
│   ├── components
│   │   ├── CartDrawer.jsx       # Cart overlay & promo actions
│   │   ├── CartDrawer.css
│   │   ├── CheckoutModal.jsx    # Shipping fields & card spacing details
│   │   ├── CheckoutModal.css
│   │   ├── ProductCard.jsx      # Grid item cards
│   │   ├── ProductCard.css
│   │   ├── ProductDetailModal.jsx # Recommendation carousel & specs view
│   │   ├── ProductDetailModal.css
│   │   ├── ProductList.jsx      # Search input, sidebar filters, sorting controls
│   │   ├── ProductList.css
│   │   ├── SkeletonLoader.jsx   # Catalog layout wireframe shimmers
│   │   ├── SkeletonLoader.css
│   │   ├── ToastContainer.jsx   # Action alert queue
│   │   └── ToastContainer.css
│   ├── App.jsx                  # Main coordinator layout & state hydration
│   ├── App.css                  # Navbars, banners, & footer styling
│   ├── index.css                # Global styles & layout animations
│   └── main.jsx                 # Entry root mounting
├── index.html                   # HTML Entry template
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
  [ git clone https://github.com/your-username/bharatbazaar-storefront.git](https://github.com/jash1509/API-based-Product-Listing-ReactJS-.git)
   ```

2. **Navigate into the project directory:**
   ```bash
   cd bharatbazaar-storefront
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
1. **Efficient State Synchronization**: Hydrating cart and wishlist arrays from `localStorage` on init, coupled with automated `useEffect` triggers for writing updates back asynchronously.
2. **Layout Stability (UX)**: Showing how skeleton shimmer grids match the exact aspect ratio of ready cards to avoid Cumulative Layout Shift (CLS).
3. **Advanced Input Validation & Masking**: The credit card field automatically inserts spaces, exp dates insert `/` dynamically, and the UPI field validates VPAs, demonstrating real-world transaction flow control.
4. **Performance Tuning**: Using React's `useMemo` hooks for combining category tabs, search queries, ratings, and price range filters into a single efficient computation step.
