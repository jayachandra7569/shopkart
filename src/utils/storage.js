export const KEYS = {
  users: "shopkart-users",
  currentUser: "shopkart-current-user",
  products: "shopkart-products",
  cart: "shopkart-cart",
  wishlist: "shopkart-wishlist",
  orders: "shopkart-orders",
};

export const CATEGORIES = [
  { name: "Electronics", emoji: "🎧", desc: "Gadgets & accessories" },
  { name: "Fashion", emoji: "👟", desc: "Style for every day" },
  { name: "Home", emoji: "🏡", desc: "Make home beautiful" },
  { name: "Sports", emoji: "🏃", desc: "Move with confidence" },
];

export const ORDER_STATUSES = ["Order placed", "Shipped", "Out for delivery", "Delivered", "Cancelled"];

export function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage can be full or blocked (private mode) - the app keeps working in memory */
  }
}

export function makeId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function formatPrice(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
}

export function discountPercent(product) {
  const price = Number(product.price) || 0;
  const old = Number(product.oldPrice) || 0;
  return old > price && price > 0 ? Math.round(((old - price) / old) * 100) : 0;
}

export const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='450' viewBox='0 0 600 450'><rect width='600' height='450' fill='#eef1f5'/><g fill='none' stroke='#a6b0bd' stroke-width='10' stroke-linecap='round' stroke-linejoin='round'><rect x='215' y='145' width='170' height='140' rx='18'/><circle cx='265' cy='195' r='16'/><path d='M222 270l55-50 40 36 25-22 43 38'/></g><text x='300' y='345' font-family='Arial' font-size='22' fill='#7b8794' text-anchor='middle'>Image not available</text></svg>`
  );
