// src/components/CartContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export default function CartProvider({ children }) {
  const authRaw = localStorage.getItem("auth");
  const auth = authRaw ? JSON.parse(authRaw) : null;
  const userId = auth?.id || "guest";

  const load = () => {
    try {
      const raw = localStorage.getItem(`cart_${userId}`);
      return raw ? JSON.parse(raw) : { items: [], total: 0 };
    } catch {
      return { items: [], total: 0 };
    }
  };

  const [cart, setCart] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(`cart_${userId}`, JSON.stringify(cart));
    } catch (e) {
      console.error("Cart save failed", e);
    }
  }, [cart, userId]);

  const recalc = items => items.reduce((s, it) => s + (it.price || 0) * it.qty, 0);

  function addItem(food, qty = 1) {
    console.info("addItem", food, qty);
    if (!food) return { success: false, error: "no food" };
    if (String(food?.available).toUpperCase() !== "YES") return { success: false, error: "Not available" };
    qty = Math.max(1, parseInt(qty) || 1);

    setCart(prev => {
      const items = [...prev.items];
      const idx = items.findIndex(i => Number(i.foodId) === Number(food.id));
      if (idx >= 0) items[idx] = { ...items[idx], qty: items[idx].qty + qty };
      else items.push({ foodId: food.id, name: food.name, price: food.price, qty, available: food.available });
      return { items, total: recalc(items) };
    });
    return { success: true };
  }

  function updateQuantity(foodId, qty) {
    qty = Math.max(1, parseInt(qty) || 1);
    setCart(prev => {
      const items = prev.items.map(it => (Number(it.foodId) === Number(foodId) ? { ...it, qty } : it));
      return { items, total: recalc(items) };
    });
    console.info("updateQuantity", foodId, qty);
  }

  function removeItem(foodId) {
    setCart(prev => {
      const items = prev.items.filter(it => Number(it.foodId) !== Number(foodId));
      return { items, total: recalc(items) };
    });
  }

  function clearCart() {
    setCart({ items: [], total: 0 });
    try { localStorage.removeItem(`cart_${userId}`); } catch {}
  }

  async function placeOrder(placeholderUserId = userId) {
    console.info("placeOrder", placeholderUserId, cart);
    try {
      const res = await fetch("/api/order/place", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: placeholderUserId, items: cart.items })
      });
      if (res.ok) {
        clearCart();
        return { success: true, source: "backend" };
      }
    } catch (e) {
      console.warn("placeOrder backend error", e);
    }
    try {
      const key = `orders_${placeholderUserId}`;
      const raw = localStorage.getItem(key);
      const list = raw ? JSON.parse(raw) : [];
      const order = { id: `local-${Date.now()}`, items: cart.items, placedAt: new Date().toISOString() };
      list.push(order);
      localStorage.setItem(key, JSON.stringify(list));
      clearCart();
      return { success: true, source: "local", data: order };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }

  const value = { cart, addItem, updateQuantity, removeItem, clearCart, placeOrder };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
