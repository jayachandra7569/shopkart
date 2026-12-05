import { CATEGORIES } from "../utils/storage";

export const PRICE_RANGES = [
  { value: "", label: "Any price" },
  { value: "0-500", label: "Under ₹500" },
  { value: "500-1000", label: "₹500 – ₹1,000" },
  { value: "1000-2000", label: "₹1,000 – ₹2,000" },
  { value: "2000-", label: "₹2,000 & above" },
];

/* Filter panel: fully controlled by the URL (values + onChange come from the Products page). */
export default function Sidebar({ open, category, price, deals, onChange, onClear, hasFilters }) {
  return (
    <aside className={`sidebar ${open ? "open" : ""}`} aria-label="Filters">
      <div className="sidebar-head">
        <h3>Filters</h3>
        {hasFilters && <button type="button" className="text-btn" onClick={onClear}>Clear all</button>}
      </div>

      <fieldset>
        <legend>Category</legend>
        <label className="radio-line"><input type="radio" name="category" checked={!category} onChange={() => onChange("category", "")} /> All categories</label>
        {CATEGORIES.map((c) => (
          <label key={c.name} className="radio-line">
            <input type="radio" name="category" checked={category === c.name} onChange={() => onChange("category", c.name)} /> {c.name}
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend>Price</legend>
        {PRICE_RANGES.map((r) => (
          <label key={r.value || "any"} className="radio-line">
            <input type="radio" name="price" checked={price === r.value} onChange={() => onChange("price", r.value)} /> {r.label}
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend>Offers</legend>
        <label className="radio-line">
          <input type="checkbox" checked={deals} onChange={(e) => onChange("deals", e.target.checked ? "1" : "")} /> Discounted items only
        </label>
      </fieldset>
    </aside>
  );
}
