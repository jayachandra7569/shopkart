import { Link } from "react-router-dom";
import { Logo } from "./Common";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <Logo className="footer-brand" />
          <p>Everything you need, delivered with a smile.</p>
        </div>
        <div>
          <b>Quick links</b>
          <Link to="/products">Shop products</Link>
          <Link to="/orders">Your orders</Link>
          <Link to="/profile">Your account</Link>
        </div>
        <div>
          <b>Customer service</b>
          <Link to="/help/help-centre">Help centre</Link>
          <Link to="/help/shipping">Shipping information</Link>
          <Link to="/help/returns">Returns &amp; refunds</Link>
        </div>
      </div>
      <div className="copyright">© {new Date().getFullYear()} ShopKart. Demo frontend project built with React.</div>
    </footer>
  );
}
