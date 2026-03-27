import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productAPI } from '../api';
import '../styles/Home.css';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productAPI.getAll()
      .then(res => setProducts(res.data.data.slice(0, 6)))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Abu Bakar Traders</h1>
          <p>Premium Cement Supplier & Distributor</p>
          <p className="tagline">Delivering Quality Cement Products Since the Beginning</p>
          <div className="cta-buttons">
            <Link to="/products" className="btn btn-primary">View Products</Link>
            <Link to="/book" className="btn btn-secondary">Book Now</Link>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="overview">
        <h2>About Abu Bakar Traders</h2>
        <div className="overview-content">
          <div className="overview-item">
            <h3>Our Mission</h3>
            <p>To provide the highest quality cement products and exceptional service to our customers throughout the region.</p>
          </div>
          <div className="overview-item">
            <h3>Company Owner</h3>
            <p><strong>Abu Bakar</strong> - Founder & Managing Director<br/>With over 20 years of experience in the cement distribution industry.</p>
          </div>
          <div className="overview-item">
            <h3>Our Location</h3>
            <p><strong>Abu Bakar Traders</strong><br/>
            Industrial Zone, Main Road<br/>
            City Center<br/>
            Phone: +92-300-1234567</p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <h2>Featured Products</h2>
        {loading ? (
          <p>Loading products...</p>
        ) : (
          <div className="products-grid">
            {products.map(product => (
              <div key={product._id} className="product-card">
                <div className="product-image">
                  {product.image ? (
                    <img src={product.image} alt={product.name} />
                  ) : (
                    <div className="placeholder-image">No Image</div>
                  )}
                </div>
                <div className="product-info">
                  <h4>{product.name}</h4>
                  <p className="category">{product.category}</p>
                  <p className="description">{product.description}</p>
                  <div className="product-footer">
                    <span className="price">Rs. {product.price}</span>
                    <span className="unit">{product.unit}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        <Link to="/products" className="view-all-btn">View All Products</Link>
      </section>

      {/* Services */}
      <section className="services">
        <h2>Our Services</h2>
        <div className="services-grid">
          <div className="service-card">
            <h3>Quality Assurance</h3>
            <p>All our cement products meet international quality standards and are tested rigorously.</p>
          </div>
          <div className="service-card">
            <h3>Wide Coverage</h3>
            <p>We deliver to multiple areas across the region with efficient and reliable logistics.</p>
          </div>
          <div className="service-card">
            <h3>Competitive Pricing</h3>
            <p>We offer the best prices without compromising on quality and service excellence.</p>
          </div>
          <div className="service-card">
            <h3>Online Booking</h3>
            <p>Easy online booking system to order cement products anytime, anywhere.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Ready to Order?</h2>
        <p>Browse our complete range of cement products and place your order today!</p>
        <Link to="/book" className="btn btn-primary btn-large">Start Booking</Link>
      </section>
    </div>
  );
}
