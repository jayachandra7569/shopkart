import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { EmptyState, PageHeader } from "../components/Common";
import { useShop } from "../context/ShopContext";
import { formatPrice } from "../utils/storage";

const digits = (value, max) => value.replace(/\D/g, "").slice(0, max);

export default function Checkout() {
  const { cartItems, cartTotal, cartCount, placeOrder, user, notify } = useShop();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: user?.name || "", phone: "", address: "", city: "", pincode: "", payment: "Cash on Delivery" });
  const [error, setError] = useState("");

  const change = (e) => {
    const { name, value } = e.target;
    const next = name === "phone" ? digits(value, 10) : name === "pincode" ? digits(value, 6) : value;
    setForm({ ...form, [name]: next });
    setError("");
  };

  const submit = (e) => {
    e.preventDefault();
    if (form.phone.length !== 10) return setError("Enter a valid 10-digit mobile number.");
    if (form.pincode.length !== 6) return setError("Enter a valid 6-digit PIN code.");
    if (!form.name.trim() || !form.address.trim() || !form.city.trim()) return setError("Please fill in all the address fields.");
    const result = placeOrder({ ...form, name: form.name.trim(), address: form.address.trim(), city: form.city.trim() });
    if (!result.ok) return setError(result.message);
    notify("Order placed successfully!");
    navigate(`/orders?placed=${result.order.id}`, { replace: true });
  };

  if (!cartItems.length) {
    return <main><EmptyState icon="cart" title="Your cart is empty" text="Add something to your cart before checking out." actionTo="/products" actionLabel="Continue shopping" /></main>;
  }

  return (
    <main className="content-page">
      <PageHeader eyebrow="Almost there" title="Checkout" />
      <form className="checkout-layout" onSubmit={submit}>
        <section className="form-card">
          <h2>Delivery address</h2>
          <div className="form-grid">
            <label>Full name<input name="name" required autoComplete="name" value={form.name} onChange={change} /></label>
            <label>Mobile number<input name="phone" required inputMode="numeric" autoComplete="tel" value={form.phone} onChange={change} placeholder="10-digit mobile number" /></label>
            <label className="wide">Address<input name="address" required autoComplete="street-address" value={form.address} onChange={change} placeholder="House no., street, area" /></label>
            <label>City<input name="city" required autoComplete="address-level2" value={form.city} onChange={change} /></label>
            <label>PIN code<input name="pincode" required inputMode="numeric" autoComplete="postal-code" value={form.pincode} onChange={change} placeholder="6-digit PIN code" /></label>
          </div>

          <h2>Payment method</h2>
          {["Cash on Delivery", "Demo online payment"].map((method) => (
            <label key={method} className={`pay-option ${form.payment === method ? "selected" : ""}`}>
              <input type="radio" name="payment" value={method} checked={form.payment === method} onChange={change} />
              <span><b>{method}</b><small>{method === "Cash on Delivery" ? "Pay when your order arrives" : "No real charge is made"}</small></span>
            </label>
          ))}
          {error && <p className="error-text" role="alert">{error}</p>}
        </section>

        <aside className="summary-card">
          <h3>Order summary</h3>
          {cartItems.map((i) => (
            <p key={i.productId}><span>{i.product.title} × {i.quantity}</span><b>{formatPrice(i.product.price * i.quantity)}</b></p>
          ))}
          <p><span>Delivery</span><b className="free">FREE</b></p>
          <hr />
          <h2><span>Total ({cartCount} items)</span><span>{formatPrice(cartTotal)}</span></h2>
          <button type="submit" className="btn btn-primary full-btn">Place your order</button>
          <small>Demo checkout only. No real payment is processed.</small>
        </aside>
      </form>
    </main>
  );
}
