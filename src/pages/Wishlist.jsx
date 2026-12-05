import ProductCard from "../components/ProductCard";
import { EmptyState, PageHeader } from "../components/Common";
import { useShop } from "../context/ShopContext";

export default function Wishlist() {
  const { products, wishlist } = useShop();
  const saved = products.filter((p) => wishlist.includes(p.id));

  return (
    <main className="content-page">
      <PageHeader eyebrow="Saved for later" title="Your wishlist">
        <span className="muted">{saved.length} {saved.length === 1 ? "item" : "items"}</span>
      </PageHeader>
      {saved.length ? (
        <div className="product-grid">{saved.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      ) : (
        <EmptyState icon="heart" title="Your wishlist is empty" text="Tap the heart on products you love to save them here." actionTo="/products" actionLabel="Discover products" />
      )}
    </main>
  );
}
