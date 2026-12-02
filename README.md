# BookStore — React Native & Expo E-Commerce Application

A complete, modern, frontend-only E-Commerce Bookstore application built with **React Native**, **Expo**, **React Navigation v6**, and modern JavaScript (ES6+).

---

## 📱 Features

1. **Home Screen**:
   - Promotional carousel banner with one-tap promo code discount application
   - Filterable category pills (Technology, Fiction, Business, Self-Help, Science, Design, Biography)
   - Curated horizontal book lists (🔥 Bestsellers, ✨ Staff Picks, Tech & Coding, Growth)
   - Quick "Add to Cart" and Wishlist heart toggle

2. **Explore & Search Screen**:
   - Real-time search by title, author, ISBN, or publisher
   - Filter by categories
   - Multi-mode sorting (Featured, Rating, Price: Low to High, Price: High to Low, Most Reviews)
   - View mode toggle between 2-Column Grid and Detailed List view
   - Dynamic result count and custom empty state

3. **Book Detail Screen**:
   - High-resolution hero book cover with drop shadow
   - Comprehensive book metadata (Format, Pages, Language, Publisher, Publication Date, ISBN-13)
   - Expandable / collapsible synopsis ("Read More" / "Read Less")
   - Customer ratings & review section with star breakdown
   - Related book recommendations in same category
   - Floating action bar with quantity stepper, "Add to Cart" with visual feedback, and "Buy Now"

4. **Cart Screen**:
   - Real-time line item quantity controls (+ / - / delete)
   - Live **Free Delivery Progress Tracker** (Unlocks free delivery when subtotal reaches $35)
   - Promo coupon engine with instant validation (`SPRING30` for 30% off, `DEV20` for 20% off, `WELCOME10` for $10 off orders over $40)
   - Accurate cost breakdown: Subtotal, Applied Discount, Delivery fee, Estimated 8% Tax, and Final Total
   - Sticky "Proceed to Checkout" button

5. **Checkout Screen**:
   - Multi-address selection (Home, Office)
   - Delivery speed selection (Standard Free vs Express Priority $9.99)
   - Secure mock payment methods (Credit/Debit Card, Apple Pay, Cash on Delivery)
   - Delivery instructions note input
   - Full order summary review and simulated secure order processing

6. **Order Success Screen**:
   - Order confirmation with generated Order ID (e.g. `ORD-84920`) and tracking number
   - Estimated delivery details and shipping address
   - Itemized purchased books list with cover thumbnails
   - Direct shortcuts to "View Order History" or "Continue Shopping"

7. **Orders History Screen**:
   - Complete past orders list with status indicators (`Delivered`, `Processing`, `Shipped`)
   - Expandable order detail drawer showing purchased items and shipping destination
   - One-tap "Reorder" action

8. **Wishlist Screen**:
   - Saved books management
   - Real-time badge counter on the bottom navigation tab
   - Quick "Add to Cart" and "Remove" from wishlist

9. **Profile Screen**:
   - User profile with membership tier (`Gold Bibliophile`) and loyalty points balance
   - Quick statistics counters for total orders, saved wishlist items, and points
   - Modal shortcuts for Saved Addresses, Payment Methods, and Help & Support

---

## 📂 Project Structure

```
BookStore/
├── assets/                  # App icon, splash screen, and images
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Badge.js
│   │   ├── BannerCarousel.js
│   │   ├── BookCard.js
│   │   ├── CartItem.js
│   │   ├── CategoryPill.js
│   │   ├── CustomButton.js
│   │   ├── EmptyState.js
│   │   ├── Header.js
│   │   ├── HorizontalBookList.js
│   │   ├── RatingStars.js
│   │   ├── SearchBar.js
│   │   └── SectionTitle.js
│   ├── context/             # Frontend State Management (Context API)
│   │   ├── CartContext.js
│   │   ├── OrderContext.js
│   │   ├── UserContext.js
│   │   └── WishlistContext.js
│   ├── data/                # Mock Data & Static Objects
│   │   ├── bannersData.js
│   │   ├── booksData.js
│   │   ├── categoriesData.js
│   │   └── userData.js
│   ├── navigation/          # React Navigation stacks & bottom tabs
│   │   ├── AppNavigator.js
│   │   └── TabNavigator.js
│   ├── screens/             # Application Screens
│   │   ├── BookDetailScreen.js
│   │   ├── CartScreen.js
│   │   ├── CheckoutScreen.js
│   │   ├── ExploreScreen.js
│   │   ├── HomeScreen.js
│   │   ├── OrdersScreen.js
│   │   ├── OrderSuccessScreen.js
│   │   ├── ProfileScreen.js
│   │   └── WishlistScreen.js
│   ├── styles/              # Design System & Theme
│   │   ├── colors.js
│   │   ├── globalStyles.js
│   │   └── typography.js
│   └── utils/               # Formatting & Helper Functions
│       ├── formatters.js
│       └── validators.js
├── App.js                   # Application Entry Point & Context Providers
├── app.json                 # Expo Configuration
├── babel.config.js          # Babel Configuration
└── package.json             # Project Dependencies & Scripts
```

---

## 🚀 How to Run the Application

### 1. Prerequisites
Ensure you have **Node.js** (v18 or newer) installed on your machine.
Optionally install the **Expo Go** app on your physical iOS or Android mobile device.

### 2. Navigate into the Project Folder
```bash
cd BookStore
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Start the Expo Development Server
```bash
npx expo start
```
or
```bash
npm start
```

### 5. Running on a Device or Emulator:
- **Physical Device**: Open the **Expo Go** app on your phone and scan the QR code printed in your terminal (use iOS Camera on iPhone or Expo Go scanner on Android).
- **iOS Simulator** (Mac only): Press `i` in the terminal once the bundler starts.
- **Android Emulator**: Press `a` in the terminal once the bundler starts.
- **Web Browser**: Press `w` in the terminal to preview in Google Chrome, Safari, or Edge.
