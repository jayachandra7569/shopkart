import { Link } from "react-router-dom";
import Icon from "../components/Icons";
import ProductCard from "../components/ProductCard";
import { SafeImage } from "../components/Common";
import { useShop } from "../context/ShopContext";
import { CATEGORIES, discountPercent } from "../utils/storage";

const perks = [
  { icon: "truck", title: "Free delivery", text: "On eligible orders" },
  { icon: "returns", title: "Easy returns", text: "Hassle-free refunds" },
  { icon: "shield", title: "Secure shopping", text: "Your data stays safe" },
  { icon: "chat", title: "Friendly support", text: "We're here to help" },
];

export default function Home() {
  const { products } = useShop();
  const deals = [...products].filter((p) => discountPercent(p) > 0 && p.stock > 0).sort((a, b) => discountPercent(b) - discountPercent(a)).slice(0, 4);
  const popular = products.slice(0, 8);
  const heroImages = products.slice(0, 3);

  return (
    <main>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">The big shopping day</span>
            <h1>Find your next <em>favourite thing.</em></h1>
            <p>Great finds at everyday prices. Explore electronics, fashion, home and sports picked just for you.</p>
            <div className="hero-actions">
              <Link className="btn btn-primary btn-lg" to="/products">Start shopping</Link>
              <Link className="btn btn-ghost btn-lg" to="/products?deals=1">View deals</Link>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            {heroImages.map((p, i) => (
              <div key={p.id} className={`hero-photo hero-photo-${i + 1}`}><SafeImage src={p.image} alt="" /></div>
            ))}
            <span className="float-tag">Up to {Math.max(0, ...products.map(discountPercent))}% off ✨</span>
          </div>
        </div>
      </section>

      <section className="perks">
        {perks.map((p) => (
          <div key={p.title} className="perk">
            <span className="perk-icon"><Icon name={p.icon} size={22} /></span>
            <div><b>{p.title}</b><small>{p.text}</small></div>
          </div>
        ))}
      </section>

      <section className="section">
        <div className="section-heading">
          <div><span className="eyebrow">Explore</span><h2>Shop by category</h2></div>
          <Link to="/products" className="link-arrow">View all →</Link>
        </div>
        <div className="category-grid">
          {CATEGORIES.map((c) => (
            <Link to={`/products?category=${c.name}`} className="category-tile" key={c.name}>
              <span className="category-emoji">{c.emoji}</span>
              <b>{c.name}</b>
              <small>{c.desc}</small>
            </Link>
          ))}
        </div>
      </section>

      {deals.length > 0 && (
        <section className="section">
          <div className="section-heading">
            <div><span className="eyebrow">Limited time</span><h2>Today's best deals</h2></div>
            <Link to="/products?deals=1" className="link-arrow">See all deals →</Link>
          </div>
          <div className="product-grid">{deals.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </section>
      )}

      <section className="section">
        <div className="section-heading">
          <div><span className="eyebrow">Handpicked for you</span><h2>Popular right now</h2></div>
          <Link to="/products" className="link-arrow">See all products →</Link>
        </div>
        <div className="product-grid">{popular.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>

      <section className="promo-strip">
        <div>
          <span className="eyebrow">Shop smarter</span>
          <h2>Good things are just a click away.</h2>
          <p>Discover everyday essentials at prices that make you smile.</p>
        </div>
        <Link to="/products" className="btn btn-primary btn-lg">Explore deals</Link>
      </section>
    </main>
  );
}
