import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Cart.css";

export default function Cart() {
  const { items, updateQty, removeFromCart, clearCart, totals } = useCart();

  if (items.length === 0) {
    return (
      <div className="container">
        <div className="cart__empty">
          <span className="mono cart__empty-tag">CART · EMPTY</span>
          <h1>Nothing on the ledger yet</h1>
          <p>Items you add from the catalog will be itemized here.</p>
          <Link to="/" className="btn btn--primary">
            Browse the catalog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="container">
        <h1 className="cart__title">Your Cart</h1>
        <p className="cart__subtitle mono">{totals.itemCount} item(s) on the ledger</p>

        <div className="cart__grid">
          <div className="cart__list">
            {items.map((item) => (
              <div className="cart__row" key={item.id}>
                <Link to={`/product/${item.id}`} className="cart__row-img">
                  <img src={item.thumbnail} alt={item.title} />
                </Link>
                <div className="cart__row-info">
                  <Link to={`/product/${item.id}`} className="cart__row-title">
                    {item.title}
                  </Link>
                  <span className="cart__row-price mono">${item.price.toFixed(2)} each</span>
                </div>

                <div className="stepper">
                  <button
                    type="button"
                    onClick={() => updateQty(item.id, item.qty - 1)}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="mono">{item.qty}</span>
                  <button
                    type="button"
                    onClick={() => updateQty(item.id, item.qty + 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <span className="cart__row-total mono">
                  ${(item.price * item.qty).toFixed(2)}
                </span>

                <button
                  type="button"
                  className="cart__remove"
                  onClick={() => removeFromCart(item.id)}
                  aria-label={`Remove ${item.title}`}
                >
                  ✕
                </button>
              </div>
            ))}

            <button type="button" className="cart__clear" onClick={clearCart}>
              Clear cart
            </button>
          </div>

          <aside className="receipt">
            <div className="receipt__head">
              <span className="mono">BILL SUMMARY</span>
              <span className="mono">No. {String(items.length).padStart(3, "0")}</span>
            </div>
            <div className="receipt__row">
              <span>Subtotal</span>
              <span className="mono">${totals.subtotal.toFixed(2)}</span>
            </div>
            <div className="receipt__row">
              <span>Discounts</span>
              <span className="mono">−${totals.discount.toFixed(2)}</span>
            </div>
            <div className="receipt__row">
              <span>Estimated tax (8%)</span>
              <span className="mono">${totals.tax.toFixed(2)}</span>
            </div>
            <div className="receipt__row">
              <span>Shipping</span>
              <span className="mono">FREE</span>
            </div>
            <div className="receipt__tear" aria-hidden="true" />
            <div className="receipt__total">
              <span>Total due</span>
              <span className="mono">${totals.total.toFixed(2)}</span>
            </div>
            <button
              type="button"
              className="btn btn--primary receipt__checkout"
              onClick={() => alert("Demo checkout — order placed! (no payment collected)")}
            >
              Checkout
            </button>
            <Link to="/" className="receipt__continue">
              Continue shopping →
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
}
