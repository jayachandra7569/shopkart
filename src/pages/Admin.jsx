import { useState } from "react";
import Icon from "../components/Icons";
import { PageHeader, SafeImage } from "../components/Common";
import { useShop } from "../context/ShopContext";
import { CATEGORIES, ORDER_STATUSES, formatPrice } from "../utils/storage";

const blank = { title: "", category: "Electronics", price: "", oldPrice: "", rating: "4.0", stock: "10", image: "", description: "" };

export default function Admin() {
  const { products, saveProduct, deleteProduct, orders, users, updateOrderStatus, notify } = useShop();
  const [form, setForm] = useState(blank);
  const [editingId, setEditingId] = useState(null);
  const [tab, setTab] = useState("products");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const reset = () => { setForm(blank); setEditingId(null); };

  const submit = (e) => {
    e.preventDefault();
    const price = Number(form.price);
    const oldPrice = Number(form.oldPrice) || 0;
    if (!form.title.trim()) return notify("Please enter a product name.", "error");
    if (!(price > 0)) return notify("Price must be greater than 0.", "error");
    if (oldPrice && oldPrice < price) return notify("Old price should be higher than the price.", "error");
    saveProduct({
      ...(editingId ? { id: editingId } : {}),
      title: form.title.trim(),
      category: form.category,
      price,
      oldPrice,
      rating: Math.min(5, Math.max(0, Number(form.rating) || 0)),
      stock: Math.max(0, Math.floor(Number(form.stock) || 0)),
      image: form.image.trim(),
      description: form.description.trim(),
    });
    reset();
  };

  const edit = (p) => {
    setForm({ ...p, price: String(p.price), oldPrice: p.oldPrice ? String(p.oldPrice) : "", rating: String(p.rating), stock: String(p.stock) });
    setEditingId(p.id);
    setTab("products");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = (p) => {
    if (!window.confirm(`Delete "${p.title}"?`)) return;
    deleteProduct(p.id);
    if (editingId === p.id) reset();
  };

  const revenue = orders.filter((o) => o.status !== "Cancelled").reduce((sum, o) => sum + o.total, 0);
  const userName = (id) => (id === "admin" ? "ShopKart Admin" : users.find((u) => u.id === id)?.name || "Customer");

  return (
    <main className="content-page">
      <PageHeader eyebrow="Store management" title="Admin dashboard" />

      <div className="admin-stats">
        <div><small>Products</small><b>{products.length}</b></div>
        <div><small>Orders</small><b>{orders.length}</b></div>
        <div><small>Customers</small><b>{users.length}</b></div>
        <div><small>Revenue</small><b>{formatPrice(revenue)}</b></div>
      </div>

      <div className="tabs" role="tablist">
        <button type="button" role="tab" aria-selected={tab === "products"} className={tab === "products" ? "active" : ""} onClick={() => setTab("products")}>Products</button>
        <button type="button" role="tab" aria-selected={tab === "orders"} className={tab === "orders" ? "active" : ""} onClick={() => setTab("orders")}>Orders ({orders.length})</button>
      </div>

      {tab === "products" ? (
        <div className="admin-layout">
          <form className="form-card admin-form" onSubmit={submit}>
            <h2>{editingId ? "Edit product" : "Add a product"}</h2>
            <label>Product name<input name="title" required value={form.title} onChange={change} /></label>
            <label>Category
              <select name="category" value={form.category} onChange={change}>
                {CATEGORIES.map((c) => <option key={c.name}>{c.name}</option>)}
              </select>
            </label>
            <div className="form-grid">
              <label>Price (₹)<input name="price" type="number" min="1" required value={form.price} onChange={change} /></label>
              <label>Old price (₹)<input name="oldPrice" type="number" min="0" value={form.oldPrice} onChange={change} /></label>
              <label>Rating (0-5)<input name="rating" type="number" min="0" max="5" step="0.1" value={form.rating} onChange={change} /></label>
              <label>Stock<input name="stock" type="number" min="0" value={form.stock} onChange={change} /></label>
            </div>
            <label>Image URL<input name="image" value={form.image} onChange={change} placeholder="https://..." /></label>
            {form.image && <div className="image-preview"><SafeImage src={form.image} alt="Preview" /></div>}
            <label>Description<textarea name="description" rows="3" value={form.description} onChange={change} /></label>
            <div className="button-row">
              <button type="submit" className="btn btn-primary">{editingId ? "Save product" : "Add product"}</button>
              {editingId && <button type="button" className="btn btn-outline" onClick={reset}>Cancel</button>}
            </div>
          </form>

          <section className="admin-products">
            <h2>Manage products ({products.length})</h2>
            {products.map((p) => (
              <div className={`admin-product ${editingId === p.id ? "editing" : ""}`} key={p.id}>
                <SafeImage src={p.image} alt="" />
                <span>
                  <b>{p.title}</b>
                  <small>{p.category} · {formatPrice(p.price)} · Stock: {p.stock}</small>
                </span>
                <button type="button" className="icon-action" aria-label={`Edit ${p.title}`} onClick={() => edit(p)}><Icon name="edit" size={16} /></button>
                <button type="button" className="icon-action danger" aria-label={`Delete ${p.title}`} onClick={() => remove(p)}><Icon name="trash" size={16} /></button>
              </div>
            ))}
            {!products.length && <p className="muted">No products yet. Add your first product using the form.</p>}
          </section>
        </div>
      ) : (
        <section className="admin-orders">
          {orders.length ? orders.map((o) => (
            <article className="order-card" key={o.id}>
              <div className="order-head">
                <div><small>Order ID</small><b>{o.id}</b></div>
                <div><small>Customer</small><b>{userName(o.userId)}</b></div>
                <div><small>Date</small><b>{new Date(o.createdAt).toLocaleDateString("en-IN")}</b></div>
                <div><small>Total</small><b>{formatPrice(o.total)}</b></div>
                <label className="status-select">Status
                  <select value={o.status} disabled={o.status === "Cancelled" || o.status === "Delivered"} onChange={(e) => updateOrderStatus(o.id, e.target.value)}>
                    {ORDER_STATUSES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </label>
              </div>
              <p className="muted">{o.items.map((i) => `${i.title} × ${i.quantity}`).join(", ")}</p>
            </article>
          )) : <p className="muted">No orders have been placed yet.</p>}
        </section>
      )}
    </main>
  );
}
