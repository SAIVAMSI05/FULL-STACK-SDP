// src/pages/CustomerOrderHistory.jsx
import React, { useEffect, useState } from "react";
import CustomerNavbar from "../components/CustomerNavbar";
import "../styles/CustomerOrderHistory.css";

export default function CustomerOrderHistory() {
  const authRaw = localStorage.getItem("auth");
  const auth = authRaw ? JSON.parse(authRaw) : null;
  const userId = auth?.id || "guest";

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await fetch(`/api/order/user/${userId}`);
        if (res.ok) {
          const json = await res.json();
          if (mounted) setOrders(Array.isArray(json) ? json : []);
          return;
        }
      } catch (e) { /* ignore */ }
      if (mounted) {
        const raw = localStorage.getItem(`orders_${userId}`);
        const list = raw ? JSON.parse(raw) : [];
        setOrders(list);
      }
    }
    load();
    return () => { mounted = false; };
  }, [userId]);

  return (
    <>
      <CustomerNavbar />
      <main className="order-history-page">
        <h2>Your Orders</h2>
        {orders.length === 0 ? (
          <div className="no-orders">No orders yet</div>
        ) : (
          <div className="order-list">
            {orders.map(o => (
              <div key={o.id} className="order-card">
                <div className="order-header">
                  <div>Order #{String(o.id)}</div>
                  <div>{new Date(o.placedAt || o.createdAt || Date.now()).toLocaleString()}</div>
                </div>
                <div className="order-items">
                  {(o.items || []).map((it, idx) => (
                    <div key={idx} className="order-item">
                      <div className="oi-name">{it.name}</div>
                      <div className="oi-qty">x{it.qty}</div>
                      <div className="oi-price">₹{((it.price || 0) * it.qty).toFixed(2)}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </>
  );
}
