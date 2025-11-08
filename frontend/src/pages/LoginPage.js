import React, { useState } from 'react';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();
    try {
      const res = await api.post('/api/users/login', { username, password });
      const user = res.data;
      onLogin(user);
      navigate('/');
    } catch (err) {
      console.error('login failed', err);
      alert(err?.response?.data?.error || 'Login failed');
    }
  }

  return (
    <div className="form" style={{ maxWidth: 420, margin: '20px auto' }}>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <label>Username
          <input value={username} onChange={e => setUsername(e.target.value)} />
        </label>
        <label>Password
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </label>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn" type="submit">Login</button>
          <button type="button" className="btn secondary" onClick={() => navigate('/register')}>Register</button>
        </div>
      </form>
    </div>
  );
}

