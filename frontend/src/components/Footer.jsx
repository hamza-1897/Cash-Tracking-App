import React from 'react';
import '../styles/Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Abu Bakar Traders</h3>
          <p>Premium cement distributor providing quality products and exceptional service.</p>
          <div className="contact-info">
            <p>📞 Phone: +92-300-1234567</p>
            <p>📧 Email: info@abtraderscement.com</p>
            <p>📍 Location: Industrial Zone, Main Road</p>
          </div>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/products">Products</a></li>
            <li><a href="/book">Book Order</a></li>
            <li><a href="/employees">Team</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Company</h4>
          <ul>
            <li><a href="/">About Us</a></li>
            <li><a href="/">Services</a></li>
            <li><a href="/">Delivery Areas</a></li>
            <li><a href="/">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Business Hours</h4>
          <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
          <p>Saturday: 9:00 AM - 4:00 PM</p>
          <p>Sunday: Closed</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} Abu Bakar Traders. All rights reserved.</p>
      </div>
    </footer>
  );
}
