import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Logo } from "../components/Common";
import { useShop } from "../context/ShopContext";

export default function Login() {
  const { login, notify } = useShop();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const result = login(email, password);
    if (result.ok) {
      notify("Signed in successfully.");
      navigate(from, { replace: true });
    } else {
      setError(result.message);
    }
  };

  const fillAdmin = () => { setEmail("admin@shopkart.com"); setPassword("admin123"); setError(""); };

  return (
    <main className="auth-wrap">
      <form className="auth-card" onSubmit={submit}>
        <Logo className="auth-brand" />
        <h1>Sign in</h1>
        {from !== "/" && <p className="info-text">Please sign in to continue.</p>}
        <label>Email address
          <input type="email" required autoComplete="email" value={email} onChange={(e) => { setEmail(e.target.value); setError(""); }} placeholder="you@example.com" />
        </label>
        <label>Password
          <input type="password" required autoComplete="current-password" value={password} onChange={(e) => { setPassword(e.target.value); setError(""); }} placeholder="Enter password" />
        </label>
        {error && <p className="error-text" role="alert">{error}</p>}
        <button type="submit" className="btn btn-primary full-btn">Continue</button>
        <div className="auth-hint">
          <b>Demo admin login</b>
          <span>admin@shopkart.com / admin123</span>
          <button type="button" className="text-btn" onClick={fillAdmin}>Fill automatically</button>
        </div>
        <p className="auth-switch">New to ShopKart? <Link to="/register" state={{ from }}>Create your account</Link></p>
      </form>
    </main>
  );
}
