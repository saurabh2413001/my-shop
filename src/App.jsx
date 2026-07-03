import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Listing from "./pages/Listing";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import { CartProvider } from "./context/CartContext";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <CartProvider>
      <ScrollToTop />
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Listing />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </main>
      <footer style={{
        borderTop: "1px solid var(--line)",
        padding: "18px 0",
        marginTop: "auto",
      }}>
        <div className="container mono" style={{ fontSize: 11, color: "var(--ink-soft)", letterSpacing: "0.03em" }}>
          LEDGER — GENERAL GOODS · CATALOG DATA VIA DUMMYJSON.COM
        </div>
      </footer>
    </CartProvider>
  );
}
