import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PageHeader } from "../components/Common";
import { useShop } from "../context/ShopContext";

export default function Profile() {
  const { user, updateProfile, orders, wishlist, logout } = useShop();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [message, setMessage] = useState(null);

  useEffect(() => {
    if (!message) return undefined;
    const t = setTimeout(() => setMessage(null), 3000);
    return () => clearTimeout(t);
  }, [message]);

  const submit = (e) => {
    e.preventDefault();
    const result = updateProfile({ name, email });
    setMessage(result.ok ? { ok: true, text: "Profile updated successfully." } : { ok: false, text: result.message });
  };

  if (!user) return null;
  const myOrders = orders.filter((o) => o.userId === user.id).length;

  return (
    <main className="content-page narrow-page">
      <PageHeader eyebrow="Your account" title="Profile details" />

      <div className="profile-summary">
        <span className="avatar avatar-lg">{user.name.trim().charAt(0).toUpperCase()}</span>
        <div>
          <b>{user.name}</b>
          <small>{user.email}{user.isAdmin ? " · Administrator" : ""}</small>
        </div>
        <div className="profile-stats">
          <Link to="/orders"><b>{myOrders}</b><small>Orders</small></Link>
          <Link to="/wishlist"><b>{wishlist.length}</b><small>Wishlist</small></Link>
        </div>
      </div>

      <form className="form-card profile-form" onSubmit={submit}>
        <label>Full name<input required value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label>Email address
          <input type="email" required disabled={user.isAdmin} value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <div className="button-row">
          <button type="submit" className="btn btn-primary">Save changes</button>
          <button type="button" className="btn btn-outline" onClick={logout}>Sign out</button>
        </div>
        {message && <p className={message.ok ? "success-text" : "error-text"} role="status">{message.text}</p>}
        <small className="muted">Changes are saved in this browser's LocalStorage.</small>
      </form>
    </main>
  );
}
