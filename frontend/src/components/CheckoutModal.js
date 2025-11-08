import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function CheckoutModal({ user }) {
  const navigate = useNavigate();
  const [name, setName] = useState(user?.username || '');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!user) {
      // redirect to login
      navigate('/login');
    }
  }, [user, navigate]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!user) return alert('Please login');
    try {
      setSubmitting(true);
      const res = await api.post('/api/checkout', { username: user.username, name, email });
      const receipt = res.data.receipt;
      alert('Order placed! Receipt ID: ' + receipt._id);
      navigate('/orders');
    } catch (err) {
      console.error('checkout failed', err);
      alert(err?.response?.data?.error || 'Checkout failed');
    } finally { setSubmitting(false); }
  }

  return (
    <div className="form" style={{maxWidth:640,margin:'0 auto'}}>
      <h2>Checkout</h2>
      <form onSubmit={handleSubmit}>
        <label>Name
          <input value={name} onChange={e=>setName(e.target.value)} />
        </label>
        <label>Email
          <input value={email} onChange={e=>setEmail(e.target.value)} />
        </label>
        <div style={{display:'flex',gap:8}}>
          <button className="btn" type="submit" disabled={submitting}>{submitting ? 'Placing...' : 'Place Order'}</button>
          <button type="button" className="btn secondary" onClick={()=>navigate('/cart')}>Back to Cart</button>
        </div>
      </form>
    </div>
  );
}

