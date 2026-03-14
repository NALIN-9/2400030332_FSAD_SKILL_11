import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './components.css';

const FakePostList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState('');
  const [categories, setCategories] = useState([]);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('https://fakestoreapi.com/products');
      setProducts(response.data);
      
      // Extract unique categories for the dropdown
      const uniqueCategories = [...new Set(response.data.map(p => p.category))];
      setCategories(uniqueCategories);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleRefresh = () => {
    fetchProducts();
  };

  const filteredProducts = categoryFilter 
    ? products.filter(product => product.category === categoryFilter)
    : products;

  return (
    <div className="component-container">
      <div className="header-actions">
        <h2>Fake API Products</h2>
        <button className="refresh-btn" onClick={handleRefresh}>
          ↻ Refresh
        </button>
      </div>
      
      <div className="filter-section">
        <label htmlFor="category">Filter by Category: </label>
        <select 
          id="category" 
          value={categoryFilter} 
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map((category, index) => (
            <option key={index} value={category}>{category}</option>
          ))}
        </select>
      </div>

      {loading && <p className="loading">Loading products...</p>}
      {error && <p className="error">Error: {error}</p>}
      {!loading && !error && (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.title} className="product-image" />
              <div className="product-info">
                <h3>{product.title}</h3>
                <p className="product-category">{product.category}</p>
                <p className="product-price">${product.price.toFixed(2)}</p>
                <p className="product-desc">
                  {product.description.length > 100 
                    ? `${product.description.substring(0, 100)}...` 
                    : product.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FakePostList;
