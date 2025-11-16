// src/context/ShopContext.jsx
import { createContext, useContext, useState } from "react";
import { initialProducts } from "../data/products";

const ShopContext = createContext();

export function ShopProvider({ children }) {
  const [products, setProducts] = useState(initialProducts);
  const [cartItems, setCartItems] = useState([]); // { productId, quantity }
  const [orders, setOrders] = useState([]); // { id, items, total, status, date }

  // Adaugă produs în coș
  function addToCart(productId) {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { productId, quantity: 1 }];
    });
  }

  // Scoate un produs din coș
  function removeFromCart(productId) {
    setCartItems((prev) => prev.filter((item) => item.productId !== productId));
  }

  // schimbă cantitatea
  function updateQuantity(productId, quantity) {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity } : item
      )
    );
  }

  function clearCart() {
    setCartItems([]);
  }

  // calculează totalul coșului
  function getCartTotal() {
    return cartItems.reduce((sum, item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return sum;
      return sum + product.price * item.quantity;
    }, 0);
  }

  function getCartDetailedItems() {
    return cartItems.map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return {
        ...item,
        product,
        subtotal: product.price * item.quantity,
      };
    });
  }

  // Verifică stoc (simplu)
  function hasStockForCart() {
    for (const item of cartItems) {
      const product = products.find((p) => p.id === item.productId);
      if (!product || product.stock < item.quantity) {
        return false;
      }
    }
    return true;
  }

  // Plasează comandă + scade stoc + adaugă în istoricul de comenzi
  function placeOrder() {
    if (cartItems.length === 0) {
      return { success: false, message: "Coșul este gol." };
    }
    if (!hasStockForCart()) {
      return { success: false, message: "Stoc insuficient pentru un produs." };
    }

    const detailedItems = getCartDetailedItems();
    const total = getCartTotal();
    const orderId = orders.length + 1;

    // Scădem stocul produselor
    setProducts((prev) =>
      prev.map((p) => {
        const item = cartItems.find((ci) => ci.productId === p.id);
        if (!item) return p;
        return { ...p, stock: p.stock - item.quantity };
      })
    );

    const newOrder = {
      id: orderId,
      items: detailedItems,
      total,
      status: "PLATITA", // simplificat: presupunem plata reușită
      date: new Date().toLocaleString(),
    };

    setOrders((prev) => [...prev, newOrder]);
    clearCart();

    return { success: true, message: "Comanda a fost plasată cu succes." };
  }

  const value = {
    products,
    cartItems,
    orders,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartDetailedItems,
    placeOrder,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  return useContext(ShopContext);
}
