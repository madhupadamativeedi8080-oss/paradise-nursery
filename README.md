# Paradise Nursery

Paradise Nursery is a dynamic e-commerce web application built for an online plant shop. The app lets customers browse houseplants grouped by category, view details such as images, names, descriptions, and prices, add plants to a shopping cart, and manage the items in their cart — including adjusting quantities and removing items — all with live-updating totals.

## Features

- **Landing Page** — A welcoming hero section with the Paradise Nursery brand, a background image, and a "Get Started" button that takes users to the plant collection.
- **About Us** — A short section describing the company's mission and story.
- **Product Listing Page** — Houseplants organized into at least three categories (Air Purifying Plants, Succulents, Flowering Plants), each with a thumbnail, name, description, and price. "Add to Cart" buttons add the plant to the cart, disable themselves once clicked, and update the cart icon count.
- **Shopping Cart Page** — Displays every item added to the cart with its thumbnail, name, and unit price, along with per-item and overall totals. Users can increase or decrease quantities, delete items, continue shopping, or proceed to a "Coming Soon" checkout.
- **Persistent Navbar** — Present on both the Product Listing and Cart pages, with links to Home, Plants, and Cart, plus a live item-count badge.

## Tech Stack

- **React** (Vite)
- **Redux Toolkit** for cart state management
- **React Router** for navigation between pages
- Plain CSS for styling

## Project Structure

```
src/
├── App.jsx                 # Landing page + route definitions
├── App.css                 # Landing page background + shared styles
├── main.jsx                # App entry point (Redux + Router providers)
├── components/
│   ├── AboutUs.jsx          # About Us section
│   ├── Navbar.jsx            # Shared navigation bar
│   ├── ProductList.jsx       # Product listing page
│   ├── CartItem.jsx          # Shopping cart page
│   └── plantsData.js         # Plant catalog data
└── redux/
    ├── store.jsx              # Redux store configuration
    └── CartSlice.jsx          # Cart slice (add/remove/update quantity)
```

## Getting Started

```bash
npm install
npm run dev
```

Then open the local development URL shown in your terminal.

## Author

Built as the final project for the "Developing Front-End Apps with React" course.
