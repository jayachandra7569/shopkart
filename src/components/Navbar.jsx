import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import Icon from "./Icons";
import { Logo } from "./Common";
import { useShop } from "../context/ShopContext";
import { CATEGORIES } from "../utils/storage";

export default function Navbar() {
  const { user, logout, cartCount, wishlist } = useShop();
  const navigate = useNavigate();
  const location = useLocation();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // keep the search box in sync with the URL (and clear it away from the products page)
  useEffect(() => {
    if (location.pathname === "/products") setQuery(new URLSearchParams(location.search).get("search") || "");
    else setQuery("");
  }, [location.pathname, location.search]);

  // close the account menu on navigation, outside click and Escape
  useEffect(() => { setMenuOpen(false); }, [location.pathname, location.search]);
  useEffect(() => {
    const onClick = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") setMenuOpen(false); };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onClick); document.removeEventListener("keydown", onKey); };
  }, []);

  const submitSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/products?search=${encodeURIComponent(q)}` : "/products");
  };

  const handleLogout = () => { logout(); setMenuOpen(false); navigate("/"); };

  const params = new URLSearchParams(location.search);
  const onProducts = location.pathname === "/products";
  const activeCategory = onProducts ? params.get("category") : null;
  const onDeals = onProducts && params.get("deals") === "1";
  const subActive = (isActive) => (isActive ? "active" : "");

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Logo />

        <form className="searchbar" onSubmit={submitSearch} role="search">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for products, brands and more"
            aria-label="Search products"
          />
          <button type="submit" aria-label="Search"><Icon name="search" size={19} /></button>
        </form>

        <nav className="nav-actions" aria-label="Main">
          {user ? (
            <div className="account-menu" ref={menuRef}>
              <button
                type="button"
                className="nav-account"
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((o) => !o)}
              >
                <span className="avatar">{user.name.trim().charAt(0).toUpperCase()}</span>
                <span className="nav-account-text">
                  <small>Hello, {user.name.split(" ")[0]}</small>
                  <strong>Account <Icon name="chevron" size={12} /></strong>
                </span>
              </button>
              {menuOpen && (
                <div className="dropdown" role="menu">
                  <Link role="menuitem" to="/profile"><Icon name="user" size={16} /> Your profile</Link>
                  <Link role="menuitem" to="/orders"><Icon name="package" size={16} /> Your orders</Link>
                  <Link role="menuitem" to="/wishlist"><Icon name="heart" size={16} /> Your wishlist</Link>
                  {user.isAdmin && <Link role="menuitem" to="/admin"><Icon name="settings" size={16} /> Admin panel</Link>}
                  <button role="menuitem" type="button" onClick={handleLogout}><Icon name="logout" size={16} /> Sign out</button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm signin-btn"><Icon name="user" size={16} /> Sign in</Link>
          )}

          <NavLink to="/orders" className="nav-link hide-sm" title="Orders"><span className="icon-wrap"><Icon name="package" size={21} /></span><span>Orders</span></NavLink>
          <NavLink to="/wishlist" className="nav-link" title="Wishlist" aria-label={`Wishlist, ${wishlist.length} items`}>
            <span className="icon-wrap"><Icon name="heart" size={21} />{wishlist.length > 0 && <i className="count-badge">{wishlist.length}</i>}</span>
            <span className="hide-sm">Wishlist</span>
          </NavLink>
          <NavLink to="/cart" className="nav-link" title="Cart" aria-label={`Cart, ${cartCount} items`}>
            <span className="icon-wrap"><Icon name="cart" size={22} />{cartCount > 0 && <i className="count-badge">{cartCount}</i>}</span>
            <span className="hide-sm">Cart</span>
          </NavLink>
        </nav>
      </div>

      <div className="subnav">
        <div className="subnav-inner">
          <NavLink to="/products" end className={() => subActive(onProducts && !activeCategory && !onDeals)}>All products</NavLink>
          {CATEGORIES.map((c) => (
            <Link key={c.name} to={`/products?category=${c.name}`} className={subActive(activeCategory === c.name)}>
              {c.name === "Home" ? "Home & Kitchen" : c.name}
            </Link>
          ))}
          <Link to="/products?deals=1" className={`deals-link ${subActive(onDeals)}`}>🔥 Today's deals</Link>
          {user?.isAdmin && <NavLink to="/admin">Admin panel</NavLink>}
        </div>
      </div>
    </header>
  );
}
