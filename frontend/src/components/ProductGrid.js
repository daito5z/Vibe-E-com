import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { Link } from 'react-router-dom';

export default function ProductGrid({ user }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => { fetchProducts(); }, []);

  async function fetchProducts() {
    try {
      setLoading(true);
      const res = await api.get('/api/products');
      setProducts(res.data);
    } catch (err) {
      console.error('Failed to fetch products', err);
      alert('Failed to fetch products');
    } finally { setLoading(false); }
  }

  async function addToCart(productId) {
    try {
      const username = user?.username;
      if (!username) return alert('Please login or register to add to cart');
      await api.post('/api/cart', { username, productId, qty: 1 });
      alert('Added to cart');
    } catch (err) {
      console.error('Add to cart failed', err);
      alert('Add to cart failed');
    }
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <h2>Products</h2>
        <Link to="/"><button className="btn">Refresh</button></Link>
      </div>
      {loading ? <p>Loading...</p> : (
        <div className="grid">
          {products.map(p => (
            <div key={p._id} className="card">
              {p.image && <img src={p.image} alt={p.title} />}
              <h3>{p.title}</h3>
              <p className="hint">₹{p.price}</p>
              <p className="product-desc">{p.description}</p>
              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                <button className="btn" onClick={() => addToCart(p._id)}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

