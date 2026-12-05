# 🛒 ShopKart

A modern, responsive e-commerce storefront built with **React** and **Vite**. It is frontend-only: products, cart, orders and accounts are stored in the browser's LocalStorage, so there is no backend to set up.

### 🔗 Live demo: [https://YOUR-PROJECT.vercel.app](https://YOUR-PROJECT.vercel.app)

---

## ✨ Features

**Shopping**
- Browse, search and sort products (price, rating, biggest discount)
- Filter by category, price range and deals, with all filters kept in the URL so links can be shared
- Product details page with quantity selector, Buy now, wishlist and related products
- Cart with stock limits, discount summary and quantity controls

**Checkout & Orders**
- Validated checkout (10-digit mobile number, 6-digit PIN code)
- Cash on Delivery and demo online payment options
- Order history with status badges and order cancellation (stock is restored)

**Accounts**
- Register and sign in, with profile editing
- Protected pages that return you to where you were going after login

**Admin dashboard**
- Add, edit and delete products with a live image preview
- View all orders and update their status
- Store stats: products, orders, customers and revenue

**UX**
- Fully responsive layout (mobile, tablet, desktop)
- Toast notifications, empty states and a custom 404 page
- Accessible controls with keyboard focus styles

---

## 🧰 Tech Stack

| Area | Technology |
| --- | --- |
| UI | React 18 |
| Routing | React Router 6 |
| Build tool | Vite 5 |
| State | React Context API |
| Storage | Browser LocalStorage |
| Styling | Plain CSS (custom design tokens) |
| Hosting | Vercel |

---

## 🚀 Getting Started

**Prerequisites:** [Node.js](https://nodejs.org) 18 or later

```bash
# 1. Clone the repository
git clone https://github.com/jayachandra7569/shopkart.git
cd shopkart

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open the local URL printed in the terminal (usually http://localhost:5173).

### Other scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

---

## 🔐 Demo Credentials

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@shopkart.com` | `admin123` |
| Customer | Register any new account | |

---

## 📁 Project Structure

```
shopkart/
├── index.html
├── vite.config.js
├── vercel.json            # SPA rewrite so page refreshes don't 404
└── src/
    ├── main.jsx
    ├── App.jsx            # Routes
    ├── index.css          # Global styles and design tokens
    ├── components/        # Navbar, Footer, ProductCard, Sidebar, Icons...
    ├── context/           # ShopContext (cart, wishlist, auth, orders, products)
    ├── pages/             # Home, Products, ProductDetails, Cart, Checkout, Orders, Admin...
    └── utils/             # Storage helpers, price formatting
```

---

## ☁️ Deployment

The project is deployed on **Vercel** and redeploys automatically on every push to `main`.

1. Push the code to GitHub
2. Import the repository in [Vercel](https://vercel.com)
3. Keep the detected settings (Framework: Vite, Build: `npm run build`, Output: `dist`)
4. Click **Deploy**

---

## 📝 Notes

- This is a demo project. No real payments are processed.
- Data lives in each visitor's browser, so clearing site data resets the store.
- Passwords are stored in LocalStorage for demo purposes only. A production app would need a secure backend.
- Product images are loaded from Unsplash.

---

## 👤 Author

**Jayachandra**: [GitHub](https://github.com/jayachandra7569)
