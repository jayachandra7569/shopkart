import { Link, useSearchParams } from "react-router-dom";
import { EmptyState, PageHeader, SafeImage } from "../components/Common";
import { useShop } from "../context/ShopContext";
import { formatPrice } from "../utils/storage";

export default function Orders() {
  const { orders, user, cancelOrder } = useShop();
  const [params] = useSearchParams();
  const placed = params.get("placed");
  const mine = orders
    .filter((o) => o.userId === user?.id)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return (
    <main className="content-page">
      <PageHeader eyebrow="Thank you for shopping" title="Your orders" />
      {placed && mine.some((o) => o.id === placed) && (
        <div className="success-banner">🎉 Your order <b>{placed}</b> has been placed successfully!</div>
      )}

      {mine.length ? mine.map((order) => (
        <article className="order-card" key={order.id}>
          <div className="order-head">
            <div><small>Order placed</small><b>{new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</b></div>
            <div><small>Order ID</small><b>{order.id}</b></div>
            <div><small>Total</small><b>{formatPrice(order.total)}</b></div>
            <div><small>Payment</small><b>{order.details.payment}</b></div>
            <span className={`status-pill status-${order.status.replace(/\s+/g, "-").toLowerCase()}`}>{order.status}</span>
          </div>
          <div className="order-products">
            {order.items.map((item) => (
              <div className="order-product" key={item.id}>
                <Link to={`/product/${item.id}`}><SafeImage src={item.image} alt={item.title} /></Link>
                <span><Link to={`/product/${item.id}`}><b>{item.title}</b></Link><small>Quantity: {item.quantity} · {formatPrice(item.price)} each</small></span>
              </div>
            ))}
          </div>
          <div className="order-foot">
            <p className="muted">Delivering to: {order.details.name}, {order.details.address}, {order.details.city} - {order.details.pincode}</p>
            {order.status === "Order placed" && (
              <button type="button" className="btn btn-outline btn-sm" onClick={() => { if (window.confirm("Cancel this order?")) cancelOrder(order.id); }}>Cancel order</button>
            )}
          </div>
        </article>
      )) : (
        <EmptyState icon="package" title="No orders yet" text="Your placed orders will appear here." actionTo="/products" actionLabel="Start shopping" />
      )}
    </main>
  );
}
