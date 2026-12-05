import { Link, useParams } from "react-router-dom";
import { PageHeader } from "../components/Common";
import NotFound from "./NotFound";

const TOPICS = {
  "help-centre": {
    title: "Help centre",
    items: [
      ["How do I place an order?", "Add products to your cart, sign in, then follow the checkout steps. Cash on Delivery is available."],
      ["How do I track my order?", "Open Your orders to see the current status of every order you have placed."],
      ["Can I cancel an order?", "Yes. While an order shows 'Order placed' you can cancel it from the Your orders page."],
    ],
  },
  shipping: {
    title: "Shipping information",
    items: [
      ["Delivery charges", "Delivery is FREE on all eligible orders in this demo store."],
      ["Delivery time", "Orders are usually delivered within 3 to 7 working days."],
    ],
  },
  returns: {
    title: "Returns & refunds",
    items: [
      ["Return window", "Items can be returned within 7 days of delivery in their original condition."],
      ["Refunds", "Refunds are processed to the original payment method after the item is received."],
    ],
  },
};

export default function Info() {
  const { topic } = useParams();
  const data = TOPICS[topic];
  if (!data) return <NotFound />;
  return (
    <main className="content-page narrow-page">
      <PageHeader eyebrow="Customer service" title={data.title} />
      <div className="info-list">
        {data.items.map(([q, a]) => (
          <div className="info-item" key={q}><h3>{q}</h3><p>{a}</p></div>
        ))}
      </div>
      <p className="muted">This is a demo project, so these notes are only examples. <Link to="/products">Continue shopping →</Link></p>
    </main>
  );
}
