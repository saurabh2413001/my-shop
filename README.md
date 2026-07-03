# Ledger — General Goods

A small e-commerce catalog built with React + Vite + React Router, using the
DummyJSON products API (https://dummyjson.com/).

## What's included

- **Task 1 — Listing page** (`src/pages/Listing.jsx`)
  Fetches `https://dummyjson.com/products?limit=194`, with category filter
  chips, a text search, and sort by price/rating.
- **Task 2 — Product page** (`src/pages/ProductDetail.jsx`)
  Clicking a product navigates to `/product/:id`, which fetches
  `https://dummyjson.com/products/:id` and shows the full detail view
  (gallery, price, stock, description, spec table).
- **Task 3 — Cart page** (`src/pages/Cart.jsx`)
  Lists every item added to the cart with quantity controls, and a
  receipt-style bill summary (subtotal, discounts, tax, total). Cart state
  lives in `src/context/CartContext.jsx` and persists to `localStorage`, so
  it survives a page refresh.

## Run it locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/      Navbar, ProductCard
  context/         CartContext (cart state + localStorage)
  pages/           Listing, ProductDetail, Cart
  App.jsx          Routes
  main.jsx         Entry point, wraps App in BrowserRouter
```

## Design notes

The visual language is a "general store ledger": warm paper background,
Space Grotesk for headings, IBM Plex Mono for prices/SKUs, and a
dashed-border "price tag" sticker on each product card. The cart summary is
styled like a paper receipt with a dashed tear line above the total.
