import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function CartView({ user }) {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => { fetchCart(); }, [user]);

  async function fetchCart() {
    try {
      if (!user) return setCart({ items: [], total: 0 });
      setLoading(true);
      const res = await api.get('/api/cart', { params: { username: user.username }});
      setCart(res.data);
    } catch (err) {
      console.error('fetch cart', err);
      alert('Failed to fetch cart');
    } finally { setLoading(false); }
  }

  async function updateQty(itemId, qty) {
    try {
      await api.post(`/api/cart/${itemId}`, { username: user.username, qty });
      fetchCart();
    } catch (err) {
      console.error('update qty', err);
      alert('Failed to update quantity');
    }
  }

  async function removeItem(itemId) {
    if (!window.confirm('Remove item?')) return;
    try {
      await api.delete(`/api/cart/${itemId}`, { data: { username: user.username }});
      fetchCart();
    } catch (err) {
      console.error('remove item', err);
      alert('Failed to remove item');
    }
  }

  return (
    <div style={{display:'flex',gap:16}}>
      <div style={{flex:1}}>
        <h2>Your Cart</h2>
        {!user ? <p>Please login to see your cart.</p> : loading ? <p>Loading...</p> : (
          <>
            {cart.items.length === 0 ? <p>Cart is empty</p> : (
              <div>
                {cart.items.map(it => (
                  <div key={it.id} className="cart-item">
                    <div>
                      <strong>{it.title}</strong><div className="hint">₹{it.price}</div>
                    </div>
                    <div>
                      <input className="input-number" type="number" min="0" value={it.qty} onChange={(e)=>updateQty(it.id, Number(e.target.value))} />
                      <button className="btn secondary" onClick={()=>removeItem(it.id)}>Remove</button>
                    </div>
                    <div>₹{it.subtotal}</div>
                  </div>
                ))}
                <div style={{textAlign:'right',marginTop:12}}>
                  <strong>Total: ₹{cart.total}</strong>
                  <div style={{marginTop:8}}>
                    <button className="btn" onClick={()=>navigate('/checkout')}>Checkout</button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

