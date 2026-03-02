import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, createProduct, updateProduct, deleteProduct } from '../features/products/productSlice';

const INITIAL_FORM = { name: '', description: '', price: '', category: '', brand: '', stock: '', rating: 0 };
const CATEGORIES = ['Electronics', 'Footwear', 'Clothing', 'Home Appliances', 'Furniture', 'Sports', 'Books', 'Beauty'];

const ProductModal = ({ product, onClose, onSubmit, loading }) => {
  const [form, setForm] = useState(product ? { ...product, price: product.price, stock: product.stock } : INITIAL_FORM);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  const set = (key, val) => setForm((prev) => ({ ...prev, [key]: val }));

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{product ? 'Edit Product' : 'Add New Product'}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Product Name</label>
            <input className="form-input" value={form.name} onChange={(e) => set('name', e.target.value)} required />
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea className="form-input" rows={3} value={form.description} onChange={(e) => set('description', e.target.value)} required style={{ resize: 'vertical' }} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Price ($)</label>
              <input className="form-input" type="number" min="0" step="0.01" value={form.price} onChange={(e) => set('price', e.target.value)} required />
            </div>
            <div className="form-group">
              <label className="form-label">Stock</label>
              <input className="form-input" type="number" min="0" value={form.stock} onChange={(e) => set('stock', e.target.value)} required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-select" value={form.category} onChange={(e) => set('category', e.target.value)} required>
                <option value="">Select category</option>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Brand</label>
              <input className="form-input" value={form.brand} onChange={(e) => set('brand', e.target.value)} required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Rating (0-5)</label>
              <input className="form-input" type="number" min="0" max="5" step="0.1" value={form.rating} onChange={(e) => set('rating', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Image URL (optional)</label>
              <input className="form-input" placeholder="https://..." value={form.images?.[0] || ''} onChange={(e) => set('images', [e.target.value])} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button type="button" onClick={onClose} style={{ flex: 1, padding: '0.75rem', background: 'transparent', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: '10px', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif' }}>Cancel</button>
            <button className="btn-primary" type="submit" disabled={loading} style={{ flex: 2 }}>
              {loading ? 'Saving...' : product ? 'Update Product' : 'Create Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const AdminPage = () => {
  const dispatch = useDispatch();
  const { items, pagination, loading } = useSelector((state) => state.products);
  const [modal, setModal] = useState(null); // null | 'create' | product object
  const [page, setPage] = useState(1);

  useEffect(() => {
    dispatch(fetchProducts({ page, limit: 10, sort: 'newest' }));
  }, [dispatch, page]);

  const handleSubmit = async (formData) => {
    if (modal === 'create') {
      await dispatch(createProduct(formData));
    } else {
      await dispatch(updateProduct({ id: modal._id, ...formData }));
    }
    setModal(null);
    dispatch(fetchProducts({ page, limit: 10, sort: 'newest' }));
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Delete "${name}"? This cannot be undone.`)) {
      dispatch(deleteProduct(id));
    }
  };

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1 className="admin-title">Product Management</h1>
        <button className="btn-success" onClick={() => setModal('create')}>+ Add Product</button>
      </div>

      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Brand</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Rating</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={7} className="loading">Loading...</td></tr>
            ) : items.map((product) => (
              <tr key={product._id}>
                <td style={{ fontWeight: 600 }}>{product.name}</td>
                <td><span style={{ background: 'var(--accent-glow)', color: 'var(--accent)', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.78rem' }}>{product.category}</span></td>
                <td style={{ color: 'var(--text-muted)' }}>{product.brand}</td>
                <td style={{ fontWeight: 600 }}>${product.price.toFixed(2)}</td>
                <td><span style={{ color: product.stock === 0 ? 'var(--danger)' : product.stock < 10 ? 'var(--warning)' : 'var(--success)' }}>{product.stock}</span></td>
                <td style={{ color: 'var(--warning)' }}>★ {product.rating.toFixed(1)}</td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn-edit" onClick={() => setModal(product)}>Edit</button>
                    <button className="btn-danger" onClick={() => handleDelete(product._id, product.name)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination.pages > 1 && (
        <div className="pagination" style={{ marginTop: '1.5rem' }}>
          {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((n) => (
            <button key={n} className={`page-btn ${n === page ? 'active' : ''}`} onClick={() => setPage(n)}>{n}</button>
          ))}
        </div>
      )}

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginTop: '2rem' }}>
        {[
          { label: 'Total Products', value: pagination.total },
          { label: 'This Page', value: items.length },
          { label: 'Out of Stock', value: items.filter(p => p.stock === 0).length },
        ].map(({ label, value }) => (
          <div key={label} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem', textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'Syne, sans-serif', color: 'var(--accent)' }}>{value}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{label}</div>
          </div>
        ))}
      </div>

      {modal && (
        <ProductModal
          product={modal === 'create' ? null : modal}
          onClose={() => setModal(null)}
          onSubmit={handleSubmit}
          loading={loading}
        />
      )}
    </div>
  );
};

export default AdminPage;
