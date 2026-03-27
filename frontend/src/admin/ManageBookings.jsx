import React, { useState, useEffect } from 'react';
import { bookingAPI } from '../api';
import '../styles/ManageBookings.css';

export default function ManageBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await bookingAPI.getAll();
      setBookings(res.data.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await bookingAPI.update(id, { status: newStatus });
      fetchBookings();
    } catch (error) {
      console.error('Error updating booking:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this booking?')) {
      try {
        await bookingAPI.delete(id);
        fetchBookings();
      } catch (error) {
        console.error('Error deleting booking:', error);
      }
    }
  };

  const filteredBookings = statusFilter === 'all'
    ? bookings
    : bookings.filter(b => b.status === statusFilter);

  const statusColors = {
    pending: '#FFA500',
    confirmed: '#4169E1',
    shipped: '#1E90FF',
    delivered: '#28A745',
    cancelled: '#DC3545',
  };

  return (
    <div className="manage-bookings">
      <div className="manage-header">
        <h1>Manage Bookings</h1>
      </div>

      <div className="filter-section">
        <button
          className={`filter-btn ${statusFilter === 'all' ? 'active' : ''}`}
          onClick={() => setStatusFilter('all')}
        >
          All
        </button>
        <button
          className={`filter-btn ${statusFilter === 'pending' ? 'active' : ''}`}
          onClick={() => setStatusFilter('pending')}
        >
          Pending
        </button>
        <button
          className={`filter-btn ${statusFilter === 'confirmed' ? 'active' : ''}`}
          onClick={() => setStatusFilter('confirmed')}
        >
          Confirmed
        </button>
        <button
          className={`filter-btn ${statusFilter === 'shipped' ? 'active' : ''}`}
          onClick={() => setStatusFilter('shipped')}
        >
          Shipped
        </button>
        <button
          className={`filter-btn ${statusFilter === 'delivered' ? 'active' : ''}`}
          onClick={() => setStatusFilter('delivered')}
        >
          Delivered
        </button>
      </div>

      <div className="bookings-container">
        {loading ? (
          <p>Loading bookings...</p>
        ) : filteredBookings.length > 0 ? (
          <div className="bookings-list">
            {filteredBookings.map(booking => (
              <div key={booking._id} className="booking-card">
                <div className="booking-header">
                  <div>
                    <h4>{booking.customerName}</h4>
                    <p className="booking-id">Order ID: {booking._id.substring(0, 8)}</p>
                  </div>
                  <span
                    className="status-badge"
                    style={{ backgroundColor: statusColors[booking.status] }}
                  >
                    {booking.status.toUpperCase()}
                  </span>
                </div>

                <div className="booking-details">
                  <div className="detail-row">
                    <div className="detail-item">
                      <label>Email:</label>
                      <p>{booking.email}</p>
                    </div>
                    <div className="detail-item">
                      <label>Phone:</label>
                      <p>{booking.phone}</p>
                    </div>
                  </div>

                  <div className="detail-row">
                    <div className="detail-item">
                      <label>Address:</label>
                      <p>{booking.address}, {booking.city}</p>
                    </div>
                    <div className="detail-item">
                      <label>Total Price:</label>
                      <p className="price">Rs. {booking.totalPrice}</p>
                    </div>
                  </div>

                  <div className="detail-row">
                    <div className="detail-item">
                      <label>Order Date:</label>
                      <p>{new Date(booking.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>

                  {booking.notes && (
                    <div className="detail-row">
                      <div className="detail-item">
                        <label>Notes:</label>
                        <p>{booking.notes}</p>
                      </div>
                    </div>
                  )}

                  <div className="products-ordered">
                    <label>Products Ordered:</label>
                    <ul>
                      {booking.products && booking.products.map((item, idx) => (
                        <li key={idx}>
                          {item.productId?.name} × {item.quantity} - Rs. {item.price * item.quantity}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="booking-actions">
                  <select
                    value={booking.status}
                    onChange={(e) => handleStatusChange(booking._id, e.target.value)}
                    className="status-select"
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(booking._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>No bookings found</p>
        )}
      </div>
    </div>
  );
}
