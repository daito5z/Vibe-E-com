import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import api from './api/api';
import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import CartView from './components/CartView';
import CheckoutModal from './components/CheckoutModal';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ReceiptHistory from './pages/ReceiptHistory';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('vibe_user'));
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) localStorage.setItem('vibe_user', JSON.stringify(user));
    else localStorage.removeItem('vibe_user');
  }, [user]);

  const handleLogin = (userObj) => setUser(userObj);
  const handleLogout = () => setUser(null);

  return (
    <Router>
      <Header user={user} onLogout={handleLogout} />
      <main className="app-container">
        <Routes>
          <Route path="/" element={<ProductGrid user={user} />} />
          <Route path="/cart" element={<CartView user={user} />} />
          <Route path="/checkout" element={<CheckoutModal user={user} />} />
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
          <Route path="/register" element={<RegisterPage onRegister={handleLogin} />} />
          <Route path="/orders" element={<ReceiptHistory user={user} />} />
          <Route path="/admin" element={user?.role === 'admin' ? <AdminDashboard user={user} /> : <Navigate to="/" />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;

