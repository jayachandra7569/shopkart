import { Link } from "react-router-dom";
import Icon from "./Icons";
import { SafeImage, Stars } from "./Common";
import { useShop } from "../context/ShopContext";
import { discountPercent, formatPrice } from "../utils/storage";

export default function ProductCard({ product }) {
  const { addToCart, wishlist, toggleWishlist } = useShop();
  const saved = wishlist.includes(product.id);
  const off = discountPercent(product);
  const soldOut = product.stock <= 0;

  return (
    <article className="product-card">
      <button
        type="button"
        className={`heart-btn ${saved ? "saved" : ""}`}
        onClick={() => toggleWishlist(product.id)}
        aria-pressed={saved}
        aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
      >
        <Icon name="heart" size={18} fill={saved ? "currentColor" : "none"} />
      </button>
      {off > 0 && !soldOut && <span className="discount-badge">{off}% off</span>}

      <Link to={`/product/${product.id}`} className="product-image">
        <SafeImage src={product.image} alt={product.title} />
        {soldOut && <span className="sold-out">Out of stock</span>}
      </Link>

      <div className="product-info">
        <span className="category-label">{product.category}</span>
        <Link to={`/product/${product.id}`} className="product-title">{product.title}</Link>
        <div className="rating">
          <Stars rating={product.rating} /> <span>{Number(product.rating || 0).toFixed(1)}</span>
        </div>
        <div className="price">
          <strong>{formatPrice(product.price)}</strong>
          {product.oldPrice > product.price && <del>{formatPrice(product.oldPrice)}</del>}
        </div>
        <small className={`delivery ${product.stock > 0 && product.stock <= 5 ? "low" : ""}`}>
          {soldOut ? "Currently unavailable" : product.stock <= 5 ? `Only ${product.stock} left in stock` : "FREE delivery on eligible orders"}
        </small>
        <button type="button" className="btn btn-primary add-btn" disabled={soldOut} onClick={() => addToCart(product)}>
          <Icon name="cart" size={16} /> {soldOut ? "Sold out" : "Add to cart"}
        </button>
      </div>
    </article>
  );
}
