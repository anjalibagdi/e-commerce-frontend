import React from 'react';
import { Link } from 'react-router-dom';

const StarRating = ({ rating }) => {
  return (
    <span className="product-rating">
      ★ {rating.toFixed(1)}
    </span>
  );
};

const ProductCard = ({ product }) => {
  return (
    <Link to={`/products/${product._id}`} className="product-card">
      <img
        className="product-card-img"
        src={product.images?.[0] || `https://placehold.co/400x400/111118/6c63ff?text=${encodeURIComponent(product.name.slice(0, 10))}`}
        alt={product.name}
        onError={(e) => { e.target.src = `https://placehold.co/400x400/111118/6c63ff?text=Product`; }}
      />
      <div className="product-card-body">
        <span className="product-card-category">{product.category}</span>
        <div className="product-card-name">{product.name}</div>
        <div className="product-card-brand">{product.brand}</div>
        {product.stock === 0 && <span className="out-of-stock-badge">Out of Stock</span>}
        <div className="product-card-footer">
          <span className="product-card-price">${product.price.toFixed(2)}</span>
          {product.rating > 0 && <StarRating rating={product.rating} />}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
