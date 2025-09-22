import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/CustomerNavbar.css';

const CustomerNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate('/login');
  };

  return (
    <nav className="customer-navbar">
      <div>
        <Link to="/customer">Home</Link>
        <Link to="/customer/orders">Order History</Link>
      </div>
      <button className="logout-btn" onClick={handleLogout}>Logout</button>
    </nav>
  );
};

export default CustomerNavbar;
