import React, { useEffect, useState } from 'react';
import api from '../api/api';

export default function AdminDashboard({ user }) {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title:'', price:'', description:'', image:'' });
  const [receipts, setReceipts] = useState([]);

  useEffect(()=>{ fetchProducts(); fetchAllReceipts(); }, []);

  async function fetchProducts() {
    try {
      const res = await api.get('/api/products', { params: {} });
      setProducts(res.data);
    } catch (err) { console.error(err); alert('Failed to fetch products'); }
  }

  async function fetchAllReceipts() {
    try {
      const res = await api.get('/api/receipts/all');
      setReceipts(res.data);
    } catch (err) { console.error(err); }
  }

  function startEdit(p) {
    setEditing(p);
    setForm({ title: p.title, price: p.price, description: p.description || '', image: p.image || '' });
  }

  function resetForm() { setEditing(null); setForm({ title:'', price:'', description:'', image:'' }); }

  async function saveProduct(e) {
    e.preventDefault();
    try {
      if (editing) {
        await api.put(`/api/products/${editing._id}`, { ...form, username: user.username });
      } else {
        await api.post('/api/products', { ...form, username: user.username });
      }
      resetForm();
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert('Failed to save product');
    }
  }

  async function deleteProduct(id) {
    if (!window.confirm('Delete product?')) return;
    try {
      await api.delete(`/api/products/${id}`, { data: { username: user.username }});
      fetchProducts();
    } catch (err) { console.error(err); alert('Failed to delete'); }
  }

  return (
    <div style={{display:'grid',gridTemplateColumns:'1fr 380px',gap:16}}>
      <div>
        <h2>Admin — Products</h2>
        <div style={{display:'grid',gap:8}}>
          {products.map(p => (
            <div key={p._id} className="card" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <div>
                <strong>{p.title}</strong>
                <div className="hint">₹{p.price}</div>
              </div>
              <div style={{display:'flex',gap:8}}>
                <button className="btn secondary" onClick={()=>startEdit(p)}>Edit</button>
                <button className="btn" onClick={()=>deleteProduct(p._1d || p._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <aside className="form">
        <h3>{editing ? 'Edit Product' : 'Create Product'}</h3>
        <form onSubmit={saveProduct}>
          <label>Title
            <input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} />
          </label>
          <label>Price
            <input value={form.price} onChange={e=>setForm({...form,price:e.target.value})} />
          </label>
          <label>Description
            <textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
          </label>
          <label>Image URL
            <input value={form.image} onChange={e=>setForm({...form,image:e.target.value})} />
          </label>
          <div style={{display:'flex',gap:8}}>
            <button className="btn" type="submit">{editing ? 'Save' : 'Create'}</button>
            <button type="button" className="btn secondary" onClick={resetForm}>Reset</button>
          </div>
        </form>

        <hr style={{margin:'12px 0'}} />
        <h3>All Orders</h3>
        <div style={{maxHeight:300,overflow:'auto'}}>
          {receipts.map(r => (
            <div key={r._id} className="receipt" style={{marginBottom:8}}>
              <div className="hint">Order #{r._id} — User: {r.userId?.username || r.userId}</div>
              <div>Items: {r.items.length} — Total: ₹{r.total}</div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}

