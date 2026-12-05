import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Icon from "../components/Icons";
import ProductCard from "../components/ProductCard";
import { EmptyState, SafeImage, Stars } from "../components/Common";
import { useShop } from "../context/ShopContext";
import { discountPercent, formatPrice } from "../utils/storage";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, cart, addToCart, toggleWishlist, wishlist } = useShop();
  const product = products.find((p) => p.id === id);
  const [qty, setQty] = useState(1);

  useEffect(() => { setQty(1); }, [id]);

  if (!product) {
    return <main><EmptyState icon="search" title="Product not found" text="This product may have been removed." actionTo="/products" actionLabel="Back to shopping" /></main>;
  }

  const inCart = cart.find((i) => i.productId === product.id)?.quantity || 0;
  const maxAddable = Math.max(0, product.stock - inCart);
  const soldOut = product.stock <= 0;
  const saved = wishlist.includes(product.id);
  const off = discountPercent(product);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const add = () => addToCart(product, qty) && setQty(1);
  const buyNow = () => { if (addToCart(product, qty)) navigate("/checkout"); };

  return (
    <main className="detail-wrap">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link> / <Link to={`/products?category=${product.category}`}>{product.category}</Link> / <span>{product.title}</span>
      </nav>

      <div className="detail-page">
        <div className="detail-image"><SafeImage src={product.image} alt={product.title} loading="eager" /></div>

        <div className="detail-info">
          <span className="eyebrow">{product.category}</span>
          <h1>{product.title}</h1>
          <div className="rating"><Stars rating={product.rating} /> <span>{Number(product.rating || 0).toFixed(1)} customer rating</span></div>

          <div className="detail-price">
            <strong>{formatPrice(product.price)}</strong>
            {product.oldPrice > product.price && <del>{formatPrice(product.oldPrice)}</del>}
            {off > 0 && <span className="discount-pill">{off}% off</span>}
          </div>

          <p className="detail-description">{product.description || "No description available."}</p>

          <p className={`stock-text ${soldOut ? "out" : ""}`}>
            {soldOut ? "Currently unavailable" : product.stock <= 5 ? `Hurry, only ${product.stock} left in stock!` : `In stock (${product.stock} available)`}
          </p>
          {inCart > 0 && <p className="info-text">You already have {inCart} in your cart.</p>}

          <ul className="detail-points">
            <li><Icon name="truck" size={18} /> FREE delivery on eligible orders</li>
            <li><Icon name="returns" size={18} /> Easy 7-day returns</li>
            <li><Icon name="shield" size={18} /> Secure demo checkout</li>
          </ul>

          {!soldOut && (
            <div className="qty-row">
              <span>Quantity</span>
              <div className="quantity">
                <button type="button" aria-label="Decrease quantity" disabled={qty <= 1} onClick={() => setQty((q) => Math.max(1, q - 1))}><Icon name="minus" size={14} /></button>
                <b>{qty}</b>
                <button type="button" aria-label="Increase quantity" disabled={qty >= maxAddable} onClick={() => setQty((q) => Math.min(maxAddable, q + 1))}><Icon name="plus" size={14} /></button>
              </div>
            </div>
          )}

          <div className="detail-buttons">
            <button type="button" className="btn btn-primary btn-lg" disabled={soldOut || maxAddable <= 0} onClick={add}><Icon name="cart" size={18} /> Add to cart</button>
            <button type="button" className="btn btn-dark btn-lg" disabled={soldOut || maxAddable <= 0} onClick={buyNow}>Buy now</button>
            <button type="button" className={`btn btn-outline btn-lg ${saved ? "is-saved" : ""}`} onClick={() => toggleWishlist(product.id)} aria-pressed={saved}>
              <Icon name="heart" size={18} fill={saved ? "currentColor" : "none"} /> {saved ? "Saved" : "Wishlist"}
            </button>
          </div>
          {maxAddable <= 0 && !soldOut && <p className="info-text">You have the maximum available quantity in your cart. <Link to="/cart">View cart</Link></p>}
        </div>
      </div>

      {related.length > 0 && (
        <section className="section flush">
          <div className="section-heading"><div><span className="eyebrow">You may also like</span><h2>Related products</h2></div></div>
          <div className="product-grid">{related.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </section>
      )}
    </main>
  );
}
