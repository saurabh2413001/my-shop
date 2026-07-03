import { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import "./Listing.css";

const API_URL = "https://dummyjson.com/products?limit=194";

export default function Listing() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("default");

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        setProducts(data.products || []);
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category));
    return ["all", ...Array.from(set).sort()];
  }, [products]);

  const filtered = useMemo(() => {
    let list = products;
    if (category !== "all") {
      list = list.filter((p) => p.category === category);
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.brand?.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    if (sort === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [products, category, query, sort]);

  return (
    <div className="listing">
      <div className="container">
        <div className="listing__header">
          <div>
            <span className="listing__eyebrow mono">Full inventory index</span>
            <h1 className="listing__title">The Catalog</h1>
          </div>
          <p className="listing__count mono">
            {status === "ready" ? `${filtered.length} of ${products.length} items` : "\u00A0"}
          </p>
        </div>

        <div className="listing__controls">
          <div className="listing__chips">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                className={`chip ${category === c ? "chip--active" : ""}`}
                onClick={() => setCategory(c)}
              >
                {c.replace(/-/g, " ")}
              </button>
            ))}
          </div>

          <div className="listing__row2">
            <input
              className="listing__search"
              type="text"
              placeholder="Filter by name, brand, category…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <select
              className="listing__sort mono"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="default">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Rating: Best first</option>
            </select>
          </div>
        </div>

        {status === "loading" && (
          <div className="listing__state">
            <p className="mono">Loading the ledger…</p>
          </div>
        )}

        {status === "error" && (
          <div className="listing__state">
            <p>Couldn't reach the catalog service. Check your connection and reload.</p>
          </div>
        )}

        {status === "ready" && filtered.length === 0 && (
          <div className="listing__state">
            <p>Nothing matches that search. Try a different term or clear the filters.</p>
          </div>
        )}

        {status === "ready" && filtered.length > 0 && (
          <div className="listing__grid">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
