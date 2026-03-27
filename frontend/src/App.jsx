import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { authAPI } from './api';

// Pages
import Home from './pages/Home';
import Products from './pages/Products';
import Booking from './pages/Booking';
import Employees from './pages/Employees';
import AdminLogin from './pages/AdminLogin';

// Admin Pages
import AdminDashboard from './admin/AdminDashboard';
import ManageProducts from './admin/ManageProducts';
import ManageAreas from './admin/ManageAreas';
import ManageBookings from './admin/ManageBookings';
import ManageEmployees from './admin/ManageEmployees';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Styles
import './styles/App.css';

function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if admin is logged in
    const token = localStorage.getItem('token');
    if (token) {
      authAPI.verify()
        .then(() => setIsAdmin(true))
        .catch(() => {
          localStorage.removeItem('token');
          setIsAdmin(false);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <Router>
      <div className="app">
        {!isAdmin && <Navbar />}
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/book" element={<Booking />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/admin/login" element={<AdminLogin setIsAdmin={setIsAdmin} />} />

          {/* Admin Routes */}
          {isAdmin ? (
            <>
              <Route path="/admin/dashboard" element={<AdminDashboard setIsAdmin={setIsAdmin} />} />
              <Route path="/admin/products" element={<ManageProducts />} />
              <Route path="/admin/areas" element={<ManageAreas />} />
              <Route path="/admin/bookings" element={<ManageBookings />} />
              <Route path="/admin/employees" element={<ManageEmployees />} />
            </>
          ) : (
            <Route path="/admin/*" element={<Navigate to="/admin/login" />} />
          )}
        </Routes>
        {!isAdmin && <Footer />}
      </div>
    </Router>
  );
}

export default App;
