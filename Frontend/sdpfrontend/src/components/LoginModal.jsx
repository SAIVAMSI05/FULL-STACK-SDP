import React, { useState } from 'react';
import styles from './LoginModal.module.css';
import axios from 'axios';

const LoginModal = ({ onClose }) => {
  const [role, setRole] = useState('');
  const [showSignup, setShowSignup] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [signupUsername, setSignupUsername] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupPhone, setSignupPhone] = useState('');
  const [signupError, setSignupError] = useState('');

  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole);
    setShowSignup(false);
    setError('');
    setSignupError('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await axios.post(
        `http://localhost:8082/api/users/login`,
        { username, password },
        { headers: { 'Content-Type': 'application/json' } }
      );
      onClose();
    } catch (err) {
      setError('Invalid credentials');
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setSignupError('');
    try {
      await axios.post(
        `http://localhost:8082/api/users/signup`,
        {
          username: signupUsername,
          password: signupPassword,
          number: signupPhone
        },
        { headers: { 'Content-Type': 'application/json' } }
      );
      onClose();
    } catch (err) {
      setSignupError(err.response?.data?.message || 'Signup failed');
    }
  };

  const handleBack = () => {
    setRole('');
    setShowSignup(false);
    setUsername('');
    setPassword('');
    setSignupUsername('');
    setSignupPassword('');
    setSignupPhone('');
    setError('');
    setSignupError('');
  };

  const handleClose = () => {
    handleBack();
    onClose();
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <button className={styles.closeBtn} onClick={handleClose}>&times;</button>
        {!role ? (
          <>
            <h2 style={{ color: '#ff6600', fontWeight: 700, marginBottom: '18px' }}>Select role</h2>
            <div className={styles.roleSelectBtns}>
              <button onClick={() => handleRoleSelect('admin')} className={styles.roleBtn}>Admin</button>
              <button onClick={() => handleRoleSelect('manager')} className={styles.roleBtn}>Manager</button>
              <button onClick={() => handleRoleSelect('user')} className={styles.roleBtn}>User</button>
            </div>
          </>
        ) : !showSignup ? (
          <>
            <button className={styles.backBtn} onClick={handleBack}>&larr; Back</button>
            <h2 style={{ color: '#ff6600', fontWeight: 700 }}>
              Login as {role ? role.charAt(0).toUpperCase() + role.slice(1) : ''}
            </h2>
            <form onSubmit={handleLogin} className={styles.form}>
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={e => setUsername(e.target.value)}
                required
                className={styles.input}
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                className={styles.input}
              />
              {error && <div className={styles.error}>{error}</div>}
              <button type="submit" className={styles.submitBtn}>Login</button>
            </form>
            <div className={styles.signupLink}>
              <span>Don't have an account?</span><br />
              <a href="#" onClick={() => setShowSignup(true)}>Sign up</a>
            </div>
          </>
        ) : (
          <>
            <button className={styles.backBtn} onClick={handleBack}>&larr; Back</button>
            <h2 style={{ color: '#ff6600', fontWeight: 700 }}>
              Sign Up as {role ? role.charAt(0).toUpperCase() + role.slice(1) : ''}
            </h2>
            <form onSubmit={handleSignup} className={styles.form}>
              <input
                type="text"
                placeholder="Username"
                value={signupUsername}
                onChange={e => setSignupUsername(e.target.value)}
                required
                className={styles.input}
              />
              <input
                type="password"
                placeholder="Password"
                value={signupPassword}
                onChange={e => setSignupPassword(e.target.value)}
                required
                className={styles.input}
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={signupPhone}
                onChange={e => setSignupPhone(e.target.value)}
                required
                className={styles.input}
              />
              {signupError && <div className={styles.error}>{signupError}</div>}
              <button type="submit" className={styles.submitBtn}>Sign Up</button>
            </form>
            <div className={styles.signupLink}>
              <span>Already have an account?</span><br />
              <a href="#" onClick={() => setShowSignup(false)}>Login</a>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default LoginModal;