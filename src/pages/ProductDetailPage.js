import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProduct, clearCurrentProduct } from '../features/products/productSlice';

const ProductDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentProduct: product, loading } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProduct(id));
    return () => dispatch(clearCurrentProduct());
  }, [dispatch, id]);

  if (loading) return <div className="loading">Loading product...</div>;
  if (!product) return <div className="loading">Product not found</div>;

  const stars = '★'.repeat(Math.round(product.rating)) + '☆'.repeat(5 - Math.round(product.rating));

  return (
    <div>
      <div style={{ padding: '1rem 2rem', borderBottom: '1px solid var(--border)', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
        <Link to="/products" style={{ color: 'var(--accent)', textDecoration: 'none' }}>← Back to Products</Link>
      </div>

      <div className="product-detail">
        <div>
          <img
            className="product-detail-img"
            src={product.images?.[0] || `https://placehold.co/600x600/111118/6c63ff?text=${encodeURIComponent(product.name.slice(0, 10))}`}
            alt={product.name}
            onError={(e) => { e.target.src = `https://placehold.co/600x600/111118/6c63ff?text=Product`; }}
          />
        </div>

        <div className="product-detail-info">
          <div>
            <span className="product-card-category">{product.category}</span>
          </div>

          <h1 className="product-detail-name">{product.name}</h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ color: 'var(--warning)', fontSize: '1.1rem' }}>{stars}</span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{product.rating.toFixed(1)} ({product.numReviews} reviews)</span>
          </div>

          <div className="product-detail-price">${product.price.toFixed(2)}</div>

          <div className="product-detail-meta">
            <span className="meta-chip">Brand: {product.brand}</span>
            <span className="meta-chip">Category: {product.category}</span>
            <span className={`stock-badge ${product.stock > 0 ? 'in-stock' : 'no-stock'}`}>
              {product.stock > 0 ? `✓ In Stock (${product.stock} available)` : '✗ Out of Stock'}
            </span>
          </div>

          <p className="product-detail-desc">{product.description}</p>

          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
            Listed on {new Date(product.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
