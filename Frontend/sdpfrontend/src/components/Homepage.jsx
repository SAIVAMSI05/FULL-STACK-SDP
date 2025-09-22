import React, { useState } from 'react';
import styles from './Homepage.module.css';
import LoginModal from './LoginModal';
import logo from '../assets/food-logo.svg';

const Homepage = () => {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className={styles.pageContainer}>
      <header className={styles.header}>
        <div className={styles.logoSection}>
          <img src={logo} alt="FoodExpress Logo" className={styles.logo} />
          <span className={styles.siteName}>FoodExpress</span>
        </div>
        <button className={styles.loginBtn} onClick={() => setShowLogin(true)}>
          Login
        </button>
      </header>
      <main className={styles.centerContent}>
        <h1 className={styles.welcome}>Welcome to FoodExpress</h1>
        <p className={styles.description}>
          FoodExpress connects hungry customers with their favorite restaurants and reliable delivery personnel. Enjoy a seamless food ordering experience, real-time tracking, and fast delivery — all in one platform.
        </p>
        <div className={styles.selectRoleBlock}>
          <h2>Select Role</h2>
          {/* Add your role selection buttons/inputs here */}
        </div>
      </main>
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </div>
  );
};

export default Homepage;