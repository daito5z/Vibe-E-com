import React, { useState } from 'react';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function RegisterPage({ onRegister }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  async function handleRegister(e) {
    e.preventDefault();
    try {
      const res = await api.post('/api/users/register', { username, password });
      const user = res.data;
      onRegister(user);
      navigate('/');
    } catch (err) {
      console.error('register failed', err);
      alert(err?.response?.data?.error || 'Register failed');
    }
  }

  return (
    <div className="form" style={{maxWidth:420,margin:'20px auto'}}>
      <h2>Register</h2>
      <form onSubmit={handleRegister}>
        <label>Username
          <input value={username} onChange={e=>setUsername(e.target.value)} />
        </label>
        <label>Password
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        </label>
        <div style={{display:'flex',gap:8}}>
          <button className="btn" type="submit">Create account</button>
          <button type="button" className="btn secondary" onClick={()=>navigate('/login')}>Back to Login</button>
        </div>
      </form>
    </div>
  );
}

