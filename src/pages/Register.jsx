import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Logo } from "../components/Common";
import { useShop } from "../context/ShopContext";

export default function Register() {
  const { register, notify } = useShop();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");

  const change = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); setError(""); };

  const submit = (e) => {
    e.preventDefault();
    if (form.password.length < 6) return setError("Password must contain at least 6 characters.");
    if (form.password !== form.confirm) return setError("Passwords do not match.");
    const result = register(form);
    if (result.ok) {
      notify("Welcome to ShopKart! Your account is ready.");
      navigate(from, { replace: true });
    } else {
      setError(result.message);
    }
  };

  return (
    <main className="auth-wrap">
      <form className="auth-card" onSubmit={submit}>
        <Logo className="auth-brand" />
        <h1>Create account</h1>
        <label>Your name
          <input name="name" required autoComplete="name" value={form.name} onChange={change} placeholder="Full name" />
        </label>
        <label>Email address
          <input name="email" type="email" required autoComplete="email" value={form.email} onChange={change} placeholder="you@example.com" />
        </label>
        <label>Password
          <input name="password" type="password" minLength={6} required autoComplete="new-password" value={form.password} onChange={change} placeholder="At least 6 characters" />
        </label>
        <label>Confirm password
          <input name="confirm" type="password" required autoComplete="new-password" value={form.confirm} onChange={change} placeholder="Re-enter password" />
        </label>
        {error && <p className="error-text" role="alert">{error}</p>}
        <button type="submit" className="btn btn-primary full-btn">Create your account</button>
        <p className="auth-switch">Already have an account? <Link to="/login" state={{ from }}>Sign in</Link></p>
      </form>
    </main>
  );
}
