import { Link } from "react-router-dom";
import Icon from "./Icons";
import { FALLBACK_IMAGE } from "../utils/storage";
import { useShop } from "../context/ShopContext";

/* Image that falls back to a local placeholder once (no infinite onError loop). */
export function SafeImage({ src, alt = "", ...rest }) {
  return (
    <img
      src={src || FALLBACK_IMAGE}
      alt={alt}
      loading="lazy"
      onError={(e) => {
        if (e.currentTarget.dataset.failed) return;
        e.currentTarget.dataset.failed = "1";
        e.currentTarget.src = FALLBACK_IMAGE;
      }}
      {...rest}
    />
  );
}

export function Stars({ rating = 0 }) {
  const rounded = Math.round(Number(rating) || 0);
  return (
    <span className="stars" aria-label={`${Number(rating).toFixed(1)} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Icon key={n} name="star" size={14} strokeWidth={1.5} fill={n <= rounded ? "currentColor" : "none"} />
      ))}
    </span>
  );
}

export function Logo({ className = "" }) {
  return (
    <Link to="/" className={`brand ${className}`} aria-label="ShopKart home">
      shop<span>kart</span>
    </Link>
  );
}

export function EmptyState({ icon = "package", title, text, actionTo, actionLabel }) {
  return (
    <div className="empty-state">
      <div className="empty-icon"><Icon name={icon} size={32} /></div>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
      {actionTo && <Link className="btn btn-primary" to={actionTo}>{actionLabel}</Link>}
    </div>
  );
}

export function PageHeader({ eyebrow, title, children }) {
  return (
    <div className="page-header">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
      </div>
      {children}
    </div>
  );
}

export function ToastHost() {
  const { toasts, dismissToast } = useShop();
  return (
    <div className="toast-host" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast-${t.type}`} role="status">
          <Icon name={t.type === "error" ? "x" : "check"} size={16} />
          <span>{t.message}</span>
          <button type="button" aria-label="Dismiss" onClick={() => dismissToast(t.id)}><Icon name="x" size={14} /></button>
        </div>
      ))}
    </div>
  );
}
