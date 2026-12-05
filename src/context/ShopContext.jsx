import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { KEYS, makeId, readStorage, writeStorage } from "../utils/storage";

const ShopContext = createContext(null);

export const ADMIN_EMAIL = "admin@shopkart.com";
const ADMIN_PASSWORD = "admin123";

const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=70`;

const starterProducts = [
  { id: "p1", title: "Wireless Bluetooth Headphones", category: "Electronics", price: 1499, oldPrice: 2499, rating: 4.4, stock: 24, image: img("photo-1505740420928-5e560c06d30e"), description: "Comfortable over-ear headphones with rich sound, soft cushions and long battery life." },
  { id: "p2", title: "Smart Watch with Fitness Tracker", category: "Electronics", price: 2199, oldPrice: 3299, rating: 4.2, stock: 18, image: img("photo-1523275335684-37898b6baf30"), description: "Track your daily activity, notifications and workouts with this stylish smart watch." },
  { id: "p3", title: "Classic Everyday Backpack", category: "Fashion", price: 899, oldPrice: 1399, rating: 4.1, stock: 32, image: img("photo-1553062407-98eeb64c6a62"), description: "A lightweight everyday backpack with practical compartments and a clean design." },
  { id: "p4", title: "Minimal Ceramic Coffee Mug Set", category: "Home", price: 599, oldPrice: 899, rating: 4.5, stock: 40, image: img("photo-1517701604599-bb29b565090c"), description: "A set of elegant ceramic mugs for your morning coffee and evening tea." },
  { id: "p5", title: "Running Shoes for Men", category: "Fashion", price: 1799, oldPrice: 2799, rating: 4.3, stock: 15, image: img("photo-1542291026-7eec264c27ff"), description: "Lightweight cushioned shoes designed for everyday comfort and running." },
  { id: "p6", title: "Modern Table Lamp", category: "Home", price: 1199, oldPrice: 1699, rating: 4.0, stock: 12, image: img("photo-1507473885765-e6ed057f782c"), description: "A warm ambient lamp that adds a modern touch to your desk or bedside." },
  { id: "p7", title: "Stainless Steel Water Bottle", category: "Sports", price: 499, oldPrice: 799, rating: 4.2, stock: 50, image: img("photo-1602143407151-7111542de6e8"), description: "Reusable insulated bottle to keep drinks handy throughout the day." },
  { id: "p8", title: "Portable Mini Bluetooth Speaker", category: "Electronics", price: 999, oldPrice: 1499, rating: 4.3, stock: 21, image: img("photo-1608043152269-423dbba4e7e1"), description: "Compact wireless speaker with clear sound for home and travel." },
];

export function ShopProvider({ children }) {
  const [products, setProducts] = useState(() => readStorage(KEYS.products, starterProducts));
  const [users, setUsers] = useState(() => readStorage(KEYS.users, []));
  const [user, setUser] = useState(() => readStorage(KEYS.currentUser, null));
  const [cart, setCart] = useState(() => readStorage(KEYS.cart, []));
  const [wishlist, setWishlist] = useState(() => readStorage(KEYS.wishlist, []));
  const [orders, setOrders] = useState(() => readStorage(KEYS.orders, []));
  const [toasts, setToasts] = useState([]);
  const toastTimers = useRef({});

  useEffect(() => { writeStorage(KEYS.products, products); }, [products]);
  useEffect(() => { writeStorage(KEYS.users, users); }, [users]);
  useEffect(() => { writeStorage(KEYS.currentUser, user); }, [user]);
  useEffect(() => { writeStorage(KEYS.cart, cart); }, [cart]);
  useEffect(() => { writeStorage(KEYS.wishlist, wishlist); }, [wishlist]);
  useEffect(() => { writeStorage(KEYS.orders, orders); }, [orders]);

  /* ---------- toasts ---------- */
  const dismissToast = useCallback((id) => {
    clearTimeout(toastTimers.current[id]);
    delete toastTimers.current[id];
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback((message, type = "success") => {
    const id = makeId();
    setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
    toastTimers.current[id] = setTimeout(() => dismissToast(id), 2800);
  }, [dismissToast]);

  /* ---------- auth ---------- */
  const register = ({ name, email, password }) => {
    const normalized = email.trim().toLowerCase();
    if (normalized === ADMIN_EMAIL || users.some((u) => u.email === normalized)) {
      return { ok: false, message: "An account with this email already exists." };
    }
    const newUser = { id: makeId(), name: name.trim(), email: normalized, password };
    setUsers((prev) => [...prev, newUser]);
    setUser({ id: newUser.id, name: newUser.name, email: newUser.email });
    return { ok: true };
  };

  const login = (email, password) => {
    const normalized = email.trim().toLowerCase();
    if (normalized === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      setUser({ id: "admin", name: "ShopKart Admin", email: normalized, isAdmin: true });
      return { ok: true };
    }
    const found = users.find((u) => u.email === normalized && u.password === password);
    if (!found) return { ok: false, message: "Invalid email or password." };
    setUser({ id: found.id, name: found.name, email: found.email });
    return { ok: true };
  };

  const logout = () => setUser(null);

  const updateProfile = ({ name, email }) => {
    if (!user) return { ok: false, message: "Please sign in first." };
    const cleanName = name.trim();
    if (!cleanName) return { ok: false, message: "Name cannot be empty." };
    if (user.isAdmin) {
      setUser({ ...user, name: cleanName });
      return { ok: true };
    }
    const normalized = email.trim().toLowerCase();
    if (normalized === ADMIN_EMAIL || users.some((u) => u.id !== user.id && u.email === normalized)) {
      return { ok: false, message: "That email is already used by another account." };
    }
    setUsers((prev) => prev.map((u) => (u.id === user.id ? { ...u, name: cleanName, email: normalized } : u)));
    setUser({ ...user, name: cleanName, email: normalized });
    return { ok: true };
  };

  /* ---------- cart ---------- */
  const addToCart = (product, quantity = 1) => {
    const live = products.find((p) => p.id === product.id);
    if (!live || live.stock <= 0) {
      notify("Sorry, this item is out of stock.", "error");
      return false;
    }
    const inCart = cart.find((i) => i.productId === live.id)?.quantity || 0;
    if (inCart + quantity > live.stock) {
      notify(`Only ${live.stock} available in stock.`, "error");
      return false;
    }
    setCart((prev) => {
      const found = prev.find((i) => i.productId === live.id);
      return found
        ? prev.map((i) => (i.productId === live.id ? { ...i, quantity: i.quantity + quantity } : i))
        : [...prev, { productId: live.id, quantity }];
    });
    notify("Added to your cart.");
    return true;
  };

  const updateCartQuantity = (productId, quantity) => {
    const live = products.find((p) => p.id === productId);
    if (quantity <= 0) {
      setCart((prev) => prev.filter((i) => i.productId !== productId));
      return;
    }
    if (live && quantity > live.stock) {
      notify(`Only ${live.stock} available in stock.`, "error");
      return;
    }
    setCart((prev) => prev.map((i) => (i.productId === productId ? { ...i, quantity } : i)));
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
    notify("Item removed from cart.", "info");
  };

  const clearCart = () => setCart([]);

  /* ---------- wishlist ---------- */
  const toggleWishlist = (productId) => {
    const has = wishlist.includes(productId);
    setWishlist((prev) => (has ? prev.filter((id) => id !== productId) : [...prev, productId]));
    notify(has ? "Removed from wishlist." : "Saved to your wishlist.", has ? "info" : "success");
  };

  /* ---------- orders ---------- */
  const cartItems = useMemo(
    () => cart.map((item) => ({ ...item, product: products.find((p) => p.id === item.productId) })).filter((i) => i.product),
    [cart, products]
  );
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartSavings = cartItems.reduce(
    (sum, item) => sum + Math.max(0, (Number(item.product.oldPrice) || 0) - item.product.price) * item.quantity,
    0
  );

  const placeOrder = (details) => {
    if (!user) return { ok: false, message: "Please sign in to place an order." };
    if (!cartItems.length) return { ok: false, message: "Your cart is empty." };
    const short = cartItems.find((i) => i.quantity > i.product.stock);
    if (short) return { ok: false, message: `Only ${short.product.stock} of "${short.product.title}" left in stock.` };

    const items = cartItems.map(({ product, quantity }) => ({
      id: product.id, title: product.title, image: product.image, price: product.price, quantity,
    }));
    const order = {
      id: `SK${Date.now()}`,
      userId: user.id,
      items,
      total: items.reduce((sum, i) => sum + i.price * i.quantity, 0),
      details,
      status: "Order placed",
      createdAt: new Date().toISOString(),
    };
    setProducts((prev) =>
      prev.map((p) => {
        const bought = items.find((i) => i.id === p.id);
        return bought ? { ...p, stock: Math.max(0, p.stock - bought.quantity) } : p;
      })
    );
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    return { ok: true, order };
  };

  const cancelOrder = (orderId) => {
    const order = orders.find((o) => o.id === orderId);
    if (!order || order.status === "Cancelled" || order.status === "Delivered") return;
    setProducts((prev) =>
      prev.map((p) => {
        const item = order.items.find((i) => i.id === p.id);
        return item ? { ...p, stock: p.stock + item.quantity } : p;
      })
    );
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: "Cancelled" } : o)));
    notify("Order cancelled.", "info");
  };

  const updateOrderStatus = (orderId, status) => {
    if (status === "Cancelled") return cancelOrder(orderId);
    setOrders((prev) => prev.map((o) => (o.id === orderId && o.status !== "Cancelled" ? { ...o, status } : o)));
    notify("Order status updated.");
  };

  /* ---------- admin product management ---------- */
  const saveProduct = (product) => {
    const exists = product.id && products.some((p) => p.id === product.id);
    setProducts((prev) => (exists ? prev.map((p) => (p.id === product.id ? product : p)) : [{ ...product, id: makeId() }, ...prev]));
    notify(exists ? "Product updated." : "Product added.");
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setCart((prev) => prev.filter((i) => i.productId !== id));
    setWishlist((prev) => prev.filter((pid) => pid !== id));
    notify("Product deleted.", "info");
  };

  const value = {
    products, users, user, cart, cartItems, cartCount, cartTotal, cartSavings, wishlist, orders, toasts,
    notify, dismissToast, register, login, logout, updateProfile,
    addToCart, updateCartQuantity, removeFromCart, clearCart, toggleWishlist,
    placeOrder, cancelOrder, updateOrderStatus, saveProduct, deleteProduct,
  };
  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) throw new Error("useShop must be used inside ShopProvider");
  return context;
};
