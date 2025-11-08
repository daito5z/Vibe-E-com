import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Header({ user, onLogout }) {
  const navigate = useNavigate();

  function handleLogout() {
    onLogout();
    navigate('/');
  }

  return (
    <header className="header app-container">
      <div className="brand">Vibe Commerce</div>
      <nav className="nav">
        <Link to="/" className="hint">Products</Link>
        <Link to="/cart" className="hint">Cart</Link>
        <Link to="/orders" className="hint">Orders</Link>
        {user?.role === 'admin' && <Link to="/admin" className="hint">Admin</Link>}
        {user ? (
          <>
            <span className="hint">Hello, {user.username}</span>
            <button className="btn secondary" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login"><button className="btn">Login</button></Link>
            <Link to="/register"><button className="btn secondary">Register</button></Link>
          </>
        )}
      </nav>
    </header>
  );
}

