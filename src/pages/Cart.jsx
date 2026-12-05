import { Link } from "react-router-dom";
import Icon from "../components/Icons";
import { EmptyState, PageHeader, SafeImage } from "../components/Common";
import { useShop } from "../context/ShopContext";
import { formatPrice } from "../utils/storage";

export default function Cart() {
  const { cartItems, cartCount, cartTotal, cartSavings, updateCartQuantity, removeFromCart, clearCart, user } = useShop();

  return (
    <main className="content-page">
      <PageHeader eyebrow="Your shopping bag" title="Shopping cart">
        {cartItems.length > 0 && <button type="button" className="btn btn-outline btn-sm" onClick={clearCart}><Icon name="trash" size={15} /> Clear cart</button>}
      </PageHeader>

      {!cartItems.length ? (
        <EmptyState icon="cart" title="Your cart is waiting for something nice" text="Explore our collection and add your favourites." actionTo="/products" actionLabel="Shop now" />
      ) : (
        <div className="cart-layout">
          <section className="cart-list" aria-label="Cart items">
            {cartItems.map(({ product, quantity }) => (
              <article className="cart-item" key={product.id}>
                <Link to={`/product/${product.id}`} className="cart-thumb"><SafeImage src={product.image} alt={product.title} /></Link>
                <div className="cart-item-info">
                  <Link to={`/product/${product.id}`} className="cart-title">{product.title}</Link>
                  <span className={`stock-text ${product.stock <= 0 ? "out" : ""}`}>
                    {product.stock <= 0 ? "Out of stock" : product.stock <= 5 ? `Only ${product.stock} left` : "In stock"}
                  </span>
                  <div className="cart-controls">
                    <div className="quantity">
                      <button type="button" aria-label="Decrease quantity" onClick={() => updateCartQuantity(product.id, quantity - 1)}><Icon name="minus" size={14} /></button>
                      <b>{quantity}</b>
                      <button type="button" aria-label="Increase quantity" disabled={quantity >= product.stock} onClick={() => updateCartQuantity(product.id, quantity + 1)}><Icon name="plus" size={14} /></button>
                    </div>
                    <button type="button" className="text-btn danger" onClick={() => removeFromCart(product.id)}><Icon name="trash" size={14} /> Remove</button>
                  </div>
                </div>
                <div className="cart-price">
                  <strong>{formatPrice(product.price * quantity)}</strong>
                  {quantity > 1 && <small>{formatPrice(product.price)} each</small>}
                </div>
              </article>
            ))}
          </section>

          <aside className="summary-card">
            <h3>Order summary</h3>
            <p><span>Items ({cartCount})</span><b>{formatPrice(cartTotal + cartSavings)}</b></p>
            {cartSavings > 0 && <p className="saving"><span>Discount</span><b>− {formatPrice(cartSavings)}</b></p>}
            <p><span>Delivery</span><b className="free">FREE</b></p>
            <hr />
            <h2><span>Total</span><span>{formatPrice(cartTotal)}</span></h2>
            {cartSavings > 0 && <small className="saving-note">You save {formatPrice(cartSavings)} on this order 🎉</small>}
            <Link to="/checkout" className="btn btn-primary full-btn">{user ? "Proceed to checkout" : "Sign in to checkout"}</Link>
            <Link to="/products" className="btn btn-outline full-btn">Continue shopping</Link>
          </aside>
        </div>
      )}
    </main>
  );
}
