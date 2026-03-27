import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/AdminDashboard.css';

export default function AdminDashboard({ setIsAdmin }) {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAdmin(false);
    navigate('/');
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-sidebar">
        <div className="sidebar-header">
          <h2>ABT Admin</h2>
          <button
            className="close-menu"
            onClick={() => setShowMenu(!showMenu)}
          >
            ×
          </button>
        </div>

        <nav className="sidebar-menu">
          <div className="menu-group">
            <h4>Management</h4>
            <a href="/admin/products" className="menu-item">📦 Products</a>
            <a href="/admin/areas" className="menu-item">🗺️ Delivery Areas</a>
            <a href="/admin/bookings" className="menu-item">📋 Bookings</a>
            <a href="/admin/employees" className="menu-item">👥 Employees</a>
          </div>
        </nav>

        <button
          className="btn btn-logout"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      <div className="admin-content">
        <div className="admin-header">
          <h1>Admin Dashboard</h1>
          <p>Welcome to Abu Bakar Traders Management Panel</p>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <div className="card-icon">📦</div>
            <h3>Manage Products</h3>
            <p>Add, edit, or delete cement products</p>
            <a href="/admin/products" className="card-link">Go to Products →</a>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">🗺️</div>
            <h3>Delivery Areas</h3>
            <p>Manage delivery coverage areas</p>
            <a href="/admin/areas" className="card-link">Go to Areas →</a>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">📋</div>
            <h3>Bookings</h3>
            <p>View and manage customer orders</p>
            <a href="/admin/bookings" className="card-link">Go to Bookings →</a>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">👥</div>
            <h3>Employees</h3>
            <p>Manage team information</p>
            <a href="/admin/employees" className="card-link">Go to Employees →</a>
          </div>
        </div>

        <div className="dashboard-info">
          <h3>System Information</h3>
          <p>This is your administrative dashboard for managing Abu Bakar Traders.</p>
          <p>Use the menu on the left to navigate to different management sections.</p>
        </div>
      </div>
    </div>
  );
}
