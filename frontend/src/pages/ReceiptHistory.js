import React, { useEffect, useState } from 'react';
import api from '../api/api';

export default function ReceiptHistory({ user }) {
  const [receipts, setReceipts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(()=>{ fetchReceipts(); }, [user]);

  async function fetchReceipts() {
    try {
      if (!user) return setReceipts([]);
      setLoading(true);
      const res = await api.get('/api/receipts', { params: { username: user.username }});
      setReceipts(res.data);
    } catch (err) {
      console.error('fetch receipts', err);
      alert('Failed to fetch receipts');
    } finally { setLoading(false); }
  }

  return (
    <div style={{maxWidth:900,margin:'0 auto'}}>
      <h2>My Orders</h2>
      {!user ? <p>Please login to view order history.</p> : loading ? <p>Loading...</p> : (
        <>
          {receipts.length === 0 ? <p>No orders yet.</p> : receipts.map(r => (
            <div key={r._id} className="receipt" style={{marginBottom:12}}>
              <div style={{display:'flex',justifyContent:'space-between'}}>
                <div><strong>Order</strong> #{r._id}</div>
                <div className="hint">{new Date(r.timestamp).toLocaleString()}</div>
              </div>
              <div className="hint">Name: {r.name} — Email: {r.email}</div>
              <ul>
                {r.items.map(it => <li key={it.productId}>{it.title} × {it.qty} — ₹{it.subtotal}</li>)}
              </ul>
              <div><strong>Total: ₹{r.total}</strong></div>
            </div>
          ))}
        </>
      )}
    </div>
  );
}

