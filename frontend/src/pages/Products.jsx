import React, { useState, useEffect } from 'react';
import { productAPI } from '../api';
import '../styles/Products.css';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    productAPI.getAll()
      .then(res => {
        setProducts(res.data.data);
        setFilteredProducts(res.data.data);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleCategoryFilter = (category) => {
    setSelectedCategory(category);
    if (category === 'all') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(p => p.category === category));
    }
  };

  const categories = ['all', ...new Set(products.map(p => p.category))];

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>Our Cement Products</h1>
        <p>High-quality cement for all your construction needs</p>
      </div>

      <div className="products-container">
        {/* Filter Sidebar */}
        <div className="filters-sidebar">
          <h3>Filter by Category</h3>
          <div className="filter-options">
            {categories.map(category => (
              <button
                key={category}
                className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => handleCategoryFilter(category)}
              >
                {category === 'all' ? 'All Products' : category}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="products-main">
          {loading ? (
            <p className="loading">Loading products...</p>
          ) : filteredProducts.length > 0 ? (
            <div className="products-grid-full">
              {filteredProducts.map(product => (
                <div key={product._id} className="product-card-large">
                  <div className="product-image">
                    {product.image ? (
                      <img src={product.image} alt={product.name} />
                    ) : (
                      <div className="placeholder-image">No Image</div>
                    )}
                  </div>
                  <div className="product-details">
                    <h3>{product.name}</h3>
                    <p className="category-badge">{product.category}</p>
                    <p className="description">{product.description}</p>
                    
                    {product.features && product.features.length > 0 && (
                      <div className="features">
                        <h4>Features:</h4>
                        <ul>
                          {product.features.map((feature, idx) => (
                            <li key={idx}>{feature}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="product-meta">
                      <div className="meta-item">
                        <span className="label">Price:</span>
                        <span className="value">Rs. {product.price}</span>
                      </div>
                      <div className="meta-item">
                        <span className="label">Unit:</span>
                        <span className="value">{product.unit}</span>
                      </div>
                      <div className="meta-item">
                        <span className="label">Stock:</span>
                        <span className="value">{product.quantity} units</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-products">No products found</p>
          )}
        </div>
      </div>
    </div>
  );
}
