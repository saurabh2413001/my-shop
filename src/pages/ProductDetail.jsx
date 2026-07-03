import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./ProductDetail.css";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("loading");
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    setActiveImg(0);
    setQty(1);
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("not found");
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        setProduct(data);
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (status === "loading") {
    return (
      <div className="container">
        <p className="mono" style={{ padding: "60px 0" }}>
          Pulling the spec sheet…
        </p>
      </div>
    );
  }

  if (status === "error" || !product) {
    return (
      <div className="container">
        <div className="pd__state">
          <p>This item isn't in the ledger. It may have been delisted.</p>
          <button className="btn btn--ghost" onClick={() => navigate("/")}>
            Back to catalog
          </button>
        </div>
      </div>
    );
  }

  const hasDiscount = product.discountPercentage > 1;
  const finalPrice = hasDiscount
    ? product.price * (1 - product.discountPercentage / 100)
    : product.price;
  const images = product.images?.length ? product.images : [product.thumbnail];
  const inStock = product.stock > 0;

  function handleAdd() {
    addToCart(product, qty);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  }

  return (
    <div className="pd">
      <div className="container">
        <div className="pd__crumb mono">
          <Link to="/">Catalog</Link> / <span>{product.category}</span>
        </div>

        <div className="pd__grid">
          <div className="pd__gallery">
            <div className="pd__mainimg">
              <img src={images[activeImg]} alt={product.title} />
              {hasDiscount && (
                <span className="pd__sale-flag mono">
                  −{Math.round(product.discountPercentage)}%
                </span>
              )}
            </div>
            {images.length > 1 && (
              <div className="pd__thumbs">
                {images.map((img, i) => (
                  <button
                    key={img + i}
                    type="button"
                    className={`pd__thumb ${activeImg === i ? "pd__thumb--active" : ""}`}
                    onClick={() => setActiveImg(i)}
                  >
                    <img src={img} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="pd__info">
            <span className="pd__eyebrow mono">{product.category} · {product.brand || "unbranded"}</span>
            <h1 className="pd__title">{product.title}</h1>
            <div className="pd__rating mono">
              ★ {product.rating?.toFixed(2)} rating
            </div>

            <div className="pd__price-row">
              <span className="pd__price mono">${finalPrice.toFixed(2)}</span>
              {hasDiscount && (
                <span className="pd__price-was mono">${product.price.toFixed(2)}</span>
              )}
              <span className={`pd__stock ${inStock ? "pd__stock--in" : "pd__stock--out"}`}>
                {inStock ? `${product.stock} in stock` : "Out of stock"}
              </span>
            </div>

            <p className="pd__desc">{product.description}</p>

            <div className="pd__actions">
              <div className="stepper">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="mono">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(product.stock || 99, q + 1))}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                className="btn btn--primary"
                onClick={handleAdd}
                disabled={!inStock}
              >
                {justAdded ? "Added ✓" : "Add to cart"}
              </button>
              <button type="button" className="btn btn--ghost" onClick={() => navigate("/cart")}>
                View cart
              </button>
            </div>

            <table className="pd__specs mono">
              <tbody>
                <tr>
                  <th>SKU</th>
                  <td>{product.sku || product.id}</td>
                </tr>
                <tr>
                  <th>Weight</th>
                  <td>{product.weight ? `${product.weight} oz` : "—"}</td>
                </tr>
                <tr>
                  <th>Dimensions</th>
                  <td>
                    {product.dimensions
                      ? `${product.dimensions.width} × ${product.dimensions.height} × ${product.dimensions.depth} cm`
                      : "—"}
                  </td>
                </tr>
                <tr>
                  <th>Warranty</th>
                  <td>{product.warrantyInformation || "Standard warranty"}</td>
                </tr>
                <tr>
                  <th>Shipping</th>
                  <td>{product.shippingInformation || "Ships within 5 business days"}</td>
                </tr>
                <tr>
                  <th>Returns</th>
                  <td>{product.returnPolicy || "30 day return policy"}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
