// src/App.jsx
import { useState } from "react";
import "./App.css";
import { ShopProvider } from "./context/ShopContext";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import OrderHistory from "./components/OrderHistory";
import Login from "./components/Login";
import { useAuth } from "./context/AuthContext";

function AppContent() {
  const [view, setView] = useState("products"); // 'products' | 'cart' | 'checkout' | 'orders'
  const { user, isLoggedIn, logout } = useAuth();

  if (!isLoggedIn) {
    // dacă nu e logat, arătăm doar ecranul de Login
    return (
      <div className="app">
        <header>
          <h1>Magazin Online Simplu</h1>
        </header>
        <main>
          <Login />
        </main>
      </div>
    );
  }

  // dacă e logat, arătăm magazinul
  return (
    <div className="app">
      <header>
        <h1>Magazin Online Simplu</h1>
        <div className="header-top">
          <div className="user-info">
            Logat ca: <strong>{user.name}</strong>
          </div>
          <button onClick={logout}>Logout</button>
        </div>
        <nav>
          <button onClick={() => setView("products")}>Produse</button>
          <button onClick={() => setView("cart")}>Coș</button>
          <button onClick={() => setView("orders")}>Comenzi</button>
        </nav>
      </header>

      <main>
        {view === "products" && <ProductList />}
        {view === "cart" && <Cart goToCheckout={() => setView("checkout")} />}
        {view === "checkout" && <Checkout />}
        {view === "orders" && <OrderHistory />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <AppContent />
    </ShopProvider>
  );
}
