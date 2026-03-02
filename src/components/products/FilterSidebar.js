import React from 'react';

const FilterSidebar = ({ filters, activeFilters, onFilterChange }) => {
  const { categories = [], brands = [], priceRange = { minPrice: 0, maxPrice: 10000 } } = filters;

  const handleCategoryToggle = (cat) => {
    const current = activeFilters.category ? activeFilters.category.split(',').filter(Boolean) : [];
    const updated = current.includes(cat) ? current.filter((c) => c !== cat) : [...current, cat];
    onFilterChange('category', updated.join(','));
  };

  const handleBrandToggle = (brand) => {
    const current = activeFilters.brand ? activeFilters.brand.split(',').filter(Boolean) : [];
    const updated = current.includes(brand) ? current.filter((b) => b !== brand) : [...current, brand];
    onFilterChange('brand', updated.join(','));
  };

  const selectedCategories = activeFilters.category ? activeFilters.category.split(',') : [];
  const selectedBrands = activeFilters.brand ? activeFilters.brand.split(',') : [];

  return (
    <aside className="sidebar">
      <div className="sidebar-title">Filters</div>

      {/* In Stock */}
      <div className="filter-section">
        <button
          className={`filter-toggle ${activeFilters.inStock === 'true' ? 'active' : ''}`}
          onClick={() => onFilterChange('inStock', activeFilters.inStock === 'true' ? '' : 'true')}
        >
          <span>In Stock Only</span>
          <span>{activeFilters.inStock === 'true' ? '✓' : ''}</span>
        </button>
      </div>

      {/* Price Range */}
      <div className="filter-section">
        <span className="filter-label">Price Range</span>
        <div className="price-inputs">
          <input
            className="price-input"
            type="number"
            placeholder={`Min $${priceRange.minPrice}`}
            value={activeFilters.minPrice || ''}
            onChange={(e) => onFilterChange('minPrice', e.target.value)}
          />
          <input
            className="price-input"
            type="number"
            placeholder={`Max $${priceRange.maxPrice}`}
            value={activeFilters.maxPrice || ''}
            onChange={(e) => onFilterChange('maxPrice', e.target.value)}
          />
        </div>
      </div>

      {/* Rating */}
      <div className="filter-section">
        <span className="filter-label">Minimum Rating</span>
        {[4, 3, 2, 1].map((r) => (
          <button
            key={r}
            className={`rating-btn ${activeFilters.rating === String(r) ? 'active' : ''}`}
            onClick={() => onFilterChange('rating', activeFilters.rating === String(r) ? '' : String(r))}
          >
            {'★'.repeat(r)}{'☆'.repeat(5 - r)} & up
          </button>
        ))}
      </div>

      {/* Categories */}
      <div className="filter-section">
        <span className="filter-label">Category</span>
        {categories.map((cat) => (
          <label key={cat} className="filter-checkbox">
            <input
              type="checkbox"
              checked={selectedCategories.includes(cat)}
              onChange={() => handleCategoryToggle(cat)}
            />
            {cat}
          </label>
        ))}
      </div>

      {/* Brands */}
      <div className="filter-section">
        <span className="filter-label">Brand</span>
        {brands.map((brand) => (
          <label key={brand} className="filter-checkbox">
            <input
              type="checkbox"
              checked={selectedBrands.includes(brand)}
              onChange={() => handleBrandToggle(brand)}
            />
            {brand}
          </label>
        ))}
      </div>

      <button className="clear-filters-btn" onClick={() => onFilterChange('_clear', true)}>
        Clear All Filters
      </button>
    </aside>
  );
};

export default FilterSidebar;
