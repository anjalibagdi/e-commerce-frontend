import React, { useEffect, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, fetchFilters } from '../features/products/productSlice';
import ProductCard from '../components/products/ProductCard';
import FilterSidebar from '../components/products/FilterSidebar';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'top_rated', label: 'Top Rated' },
];

const ProductListingPage = () => {
  const dispatch = useDispatch();
  const { items, pagination, filters, loading } = useSelector((state) => state.products);

  const [activeFilters, setActiveFilters] = useState({
    search: '',
    category: '',
    brand: '',
    minPrice: '',
    maxPrice: '',
    rating: '',
    inStock: '',
    sort: 'newest',
    page: 1,
    limit: 12,
  });

  const [searchInput, setSearchInput] = useState('');

  useEffect(() => {
    dispatch(fetchFilters());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchProducts(activeFilters));
  }, [dispatch, activeFilters]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveFilters((prev) => ({ ...prev, search: searchInput, page: 1 }));
    }, 400);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const handleFilterChange = useCallback((key, value) => {
    if (key === '_clear') {
      setSearchInput('');
      setActiveFilters({ search: '', category: '', brand: '', minPrice: '', maxPrice: '', rating: '', inStock: '', sort: 'newest', page: 1, limit: 12 });
      return;
    }
    setActiveFilters((prev) => ({ ...prev, [key]: value, page: 1 }));
  }, []);

  const handlePageChange = (page) => {
    setActiveFilters((prev) => ({ ...prev, page }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPagination = () => {
    const { page, pages } = pagination;
    if (pages <= 1) return null;

    const pageNums = [];
    const delta = 2;
    for (let i = Math.max(1, page - delta); i <= Math.min(pages, page + delta); i++) {
      pageNums.push(i);
    }

    return (
      <div className="pagination">
        <button className="page-btn" disabled={page <= 1} onClick={() => handlePageChange(page - 1)}>← Prev</button>
        {pageNums[0] > 1 && (<><button className="page-btn" onClick={() => handlePageChange(1)}>1</button>{pageNums[0] > 2 && <span style={{ color: 'var(--text-muted)' }}>...</span>}</>)}
        {pageNums.map((n) => (
          <button key={n} className={`page-btn ${n === page ? 'active' : ''}`} onClick={() => handlePageChange(n)}>{n}</button>
        ))}
        {pageNums[pageNums.length - 1] < pages && (<>{pageNums[pageNums.length - 1] < pages - 1 && <span style={{ color: 'var(--text-muted)' }}>...</span>}<button className="page-btn" onClick={() => handlePageChange(pages)}>{pages}</button></>)}
        <button className="page-btn" disabled={page >= pages} onClick={() => handlePageChange(page + 1)}>Next →</button>
      </div>
    );
  };

  return (
    <div className="product-layout">
      <FilterSidebar filters={filters} activeFilters={activeFilters} onFilterChange={handleFilterChange} />

      <div className="product-area">
        <div className="toolbar">
          <div className="search-bar">
            <span style={{ color: 'var(--text-muted)', marginRight: '0.5rem' }}>🔍</span>
            <input
              type="text"
              placeholder="Search products..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span className="results-info">
              {pagination.total} product{pagination.total !== 1 ? 's' : ''}
            </span>
            <select
              className="sort-select"
              value={activeFilters.sort}
              onChange={(e) => handleFilterChange('sort', e.target.value)}
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <div className="loading">Loading products...</div>
        ) : items.length === 0 ? (
          <div className="no-results">
            <h3>No products found</h3>
            <p>Try adjusting your filters or search term</p>
          </div>
        ) : (
          <div className="product-grid">
            {items.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}

        {renderPagination()}
      </div>
    </div>
  );
};

export default ProductListingPage;
