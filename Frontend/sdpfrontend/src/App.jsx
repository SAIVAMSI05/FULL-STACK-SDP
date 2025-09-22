// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage.jsx";
import LoginModal from "./components/LoginModal.jsx";
import CustomerPage from "./pages/CustomerPage.jsx";
import CustomerOrderHistory from "./pages/CustomerOrderHistory.jsx";

export default function App() {
  return (
    <React.Suspense fallback={<div style={{padding:40}}>Loading...</div>}>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<LoginModal />} />
        <Route path="/customer" element={<CustomerPage />} />
        <Route path="/customer/orders" element={<CustomerOrderHistory />} />
        <Route path="*" element={<div style={{ padding: 40 }}>Page not found</div>} />
      </Routes>
    </React.Suspense>
  );
}
