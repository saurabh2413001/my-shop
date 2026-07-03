import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const hasDiscount = product.discountPercentage > 1;
  const finalPrice = hasDiscount
    ? product.price * (1 - product.discountPercentage / 100)
    : product.price;

  return (
    <article className="card">
      <Link to={`/product/${product.id}`} className="card__media">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
        <span className="card__tag mono">
          ${finalPrice.toFixed(2)}
          {hasDiscount && <span className="card__tag-strike">${product.price.toFixed(2)}</span>}
        </span>
        {product.stock < 10 && (
          <span className="card__stock-flag mono">LOW STOCK</span>
        )}
      </Link>

      <div className="card__body">
        <span className="card__eyebrow mono">{product.category}</span>
        <Link to={`/product/${product.id}`} className="card__title">
          {product.title}
        </Link>
        <div className="card__meta">
          <span className="card__rating mono">★ {product.rating?.toFixed(1)}</span>
          <span className="card__brand">{product.brand || "—"}</span>
        </div>
      </div>

      <button
        type="button"
        className="card__add"
        onClick={() => addToCart(product, 1)}
      >
        Add to cart
      </button>
    </article>
  );
}
