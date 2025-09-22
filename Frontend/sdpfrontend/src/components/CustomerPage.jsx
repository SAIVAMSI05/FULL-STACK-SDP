// src/pages/CustomerPage.jsx
import React, { useEffect, useState } from "react";
import CustomerNavbar from "../components/CustomerNavbar";
import "../styles/CustomerPage.css";
import { useCart } from "../components/CartContext";

export default function CustomerPage() {
  const [foods, setFoods] = useState([]);
  const { addItem } = useCart();
  const [qtyMap, setQtyMap] = useState({});

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await fetch("/api/food/all");
        if (res.ok) {
          const json = await res.json();
          if (mounted) setFoods(Array.isArray(json) ? json : []);
          return;
        }
      } catch (e) { /* ignore */ }
      if (mounted) {
        setFoods([
          { id: 1, name: "Veg Burger", price: 120.0, available: "YES", manager: { id: 1 } },
          { id: 2, name: "Paneer Roll", price: 90.0, available: "NO", manager: { id: 1 } }
        ]);
      }
    }
    load();
    return () => { mounted = false; };
  }, []);

  function inc(id) {
    setQtyMap(q => ({ ...q, [id]: Math.max(1, (q[id] || 1) + 1) }));
  }
  function dec(id) {
    setQtyMap(q => ({ ...q, [id]: Math.max(1, (q[id] || 1) - 1) }));
  }

  // ...existing code...

  return (
    <>
      <CustomerNavbar />
      {/* ...rest of your CustomerPage UI... */}
      {/* ...existing code... */}
    </>
  );

  async function handleAdd(food) {
    const qty = Math.max(1, qtyMap[food.id] || 1);
    const res = addItem(food, qty);
    if (!res.success) {
      alert(res.error || "Could not add");
    } else {
      // simple feedback; you can replace with toast
      alert(`${food.name} added (x${qty})`);
    }
  }

  return (
    <>
      <CustomerNavbar />
      <main className="customer-page">
        <section className="welcome">
          <h1>Welcome to FoodExpress</h1>
          <p>Choose items and add to cart</p>
        </section>

        <section className="food-list">
          {Array.isArray(foods) && foods.length > 0 ? (
            foods.map(food => (
              <div key={food.id} className="food-card">
                <div className="food-info">
                  <h3>{food.name}</h3>
                  <div className="food-meta">₹{(food.price || 0).toFixed(2)}</div>
                  <div className={`availability ${String(food.available).toUpperCase() === "YES" ? "yes" : "no"}`}>
                    {String(food.available).toUpperCase() === "YES" ? "Available" : "Not available"}
                  </div>
                </div>

                <div className="food-actions">
                  <div className="quantity-controls">
                    <button onClick={() => dec(food.id)} aria-label="decrease">-</button>
                    <input
                      type="number"
                      min="1"
                      value={qtyMap[food.id] || 1}
                      onChange={e => setQtyMap(q => ({ ...q, [food.id]: Math.max(1, Number(e.target.value) || 1) }))}
                    />
                    <button onClick={() => inc(food.id)} aria-label="increase">+</button>
                  </div>

                  <button
                    className="add-btn"
                    onClick={() => handleAdd(food)}
                    disabled={String(food.available).toUpperCase() !== "YES"}
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="no-foods">No items found</div>
          )}
        </section>
      </main>
    </>
  );
}
