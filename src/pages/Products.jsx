import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import Sidebar from "../components/Sidebar";
import { EmptyState } from "../components/Common";
import { useShop } from "../context/ShopContext";
import { CATEGORIES, discountPercent } from "../utils/storage";

export default function Products() {
  const { products } = useShop();
  const [params, setParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  // The URL is the single source of truth, so every link/button/filter always works.
  const category = params.get("category") || "";
  const search = (params.get("search") || "").trim();
  const sort = params.get("sort") || "featured";
  const price = params.get("price") || "";
  const deals = params.get("deals") === "1";

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next);
  };
  const clearAll = () => setParams(search ? { search } : {});
  const hasFilters = Boolean(category || price || deals);

  const filtered = useMemo(() => {
    const [min, max] = price ? price.split("-").map((v) => (v === "" ? null : Number(v))) : [null, null];
    const term = search.toLowerCase();
    const list = products.filter((p) => {
      if (category && p.category.toLowerCase() !== category.toLowerCase()) return false;
      if (min !== null && p.price < min) return false;
      if (max !== null && p.price >= max) return false;
      if (deals && discountPercent(p) <= 0) return false;
      if (term && !`${p.title} ${p.category} ${p.description}`.toLowerCase().includes(term)) return false;
      return true;
    });
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    if (sort === "discount") list.sort((a, b) => discountPercent(b) - discountPercent(a));
    return list;
  }, [products, category, price, deals, search, sort]);

  const title = search ? `Results for “${search}”` : deals && !category ? "Today's deals" : category || "All products";

  return (
    <main className="page-layout">
      <Sidebar open={showFilters} category={category} price={price} deals={deals} onChange={setParam} onClear={clearAll} hasFilters={hasFilters} />
      <section className="listing">
        <div className="listing-head">
          <div>
            <span className="eyebrow">The ShopKart collection</span>
            <h1>{title}</h1>
            <p>{filtered.length} {filtered.length === 1 ? "product" : "products"} found</p>
          </div>
          <div className="filters">
            <button type="button" className="btn btn-outline filter-toggle" aria-expanded={showFilters} onClick={() => setShowFilters((v) => !v)}>
              {showFilters ? "Hide filters" : "Filters"}{hasFilters ? " •" : ""}
            </button>
            <label className="select-label">Category
              <select value={category} onChange={(e) => setParam("category", e.target.value)}>
                <option value="">All categories</option>
                {CATEGORIES.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
              </select>
            </label>
            <label className="select-label">Sort by
              <select value={sort} onChange={(e) => setParam("sort", e.target.value === "featured" ? "" : e.target.value)}>
                <option value="featured">Featured</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
                <option value="rating">Top rated</option>
                <option value="discount">Biggest discount</option>
              </select>
            </label>
          </div>
        </div>

        {(search || hasFilters) && (
          <div className="chips">
            {search && <button type="button" className="chip" onClick={() => setParam("search", "")}>Search: {search} ✕</button>}
            {category && <button type="button" className="chip" onClick={() => setParam("category", "")}>{category} ✕</button>}
            {price && <button type="button" className="chip" onClick={() => setParam("price", "")}>Price filter ✕</button>}
            {deals && <button type="button" className="chip" onClick={() => setParam("deals", "")}>Deals only ✕</button>}
          </div>
        )}

        {filtered.length ? (
          <div className="product-grid">{filtered.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        ) : (
          <EmptyState icon="search" title="No products found" text="Try changing your search or filters." actionTo="/products" actionLabel="Reset everything" />
        )}
      </section>
    </main>
  );
}
