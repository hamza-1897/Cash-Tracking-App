import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Navbar.css';

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">🏢</span>
          Abu Bakar Traders
        </Link>

        <ul className="navbar-menu">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/products">Products</Link></li>
          <li><Link to="/book">Book Order</Link></li>
          <li><Link to="/employees">Our Team</Link></li>
          <li><Link to="/admin/login" className="admin-link">Admin</Link></li>
        </ul>
      </div>
    </nav>
  );
}
