import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import "./Navbar.css";

export default function Navbar({ search, onSearch }) {
  const { totals } = useCart();
  const navigate = useNavigate();
  const [localSearch, setLocalSearch] = useState(search ?? "");

  function handleSubmit(e) {
    e.preventDefault();
    if (onSearch) {
      onSearch(localSearch);
    } else {
      navigate(`/?q=${encodeURIComponent(localSearch)}`);
    }
  }

  return (
    <header className="nav">
      <div className="container nav__row">
        <Link to="/" className="nav__brand">
          <span className="nav__mark">LG</span>
          <span className="nav__wordmark">
            LEDGER
            <span className="nav__sub">General Goods — No. 001</span>
          </span>
        </Link>

        <form className="nav__search" onSubmit={handleSubmit} role="search">
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Search the catalog…"
            aria-label="Search products"
          />
          <button type="submit" aria-label="Search">
            ↵
          </button>
        </form>

        <Link to="/cart" className="nav__cart">
          <span className="nav__cart-label">Cart</span>
          <span className="nav__cart-badge mono">{totals.itemCount}</span>
        </Link>
      </div>
    </header>
  );
}
