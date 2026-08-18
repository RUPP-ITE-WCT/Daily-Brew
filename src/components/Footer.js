import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>The Daily Coffee Brew</h3>
          <p>Handcrafted coffee & quiet co-working spaces for students and creators.</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Hours</h4>
          <p>Mon - Fri: 6:30 AM - 8:00 PM</p>
          <p>Sat - Sun: 7:30 AM - 9:00 PM</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} The Daily Coffee Brew. All rights reserved.</p>
      </div>
    </footer>
  );
}