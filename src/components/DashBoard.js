import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function DashBoard() {
  const [error, setError] = useState("");
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    setError("");
    try {
      await logout();
      navigate("/login");
    } catch {
      setError("Failed to log out. Please try again.");
    }
  }

  const recentOrders = [
    { id: "ORD-8821", date: "Aug 15, 2026", item: "Caramel Latte, Butter Croissant", total: "$4.25" },
    { id: "ORD-7412", date: "Aug 10, 2026", item: "Cold Brew", total: "$2.50" },
  ];

  return (
    <div className="content-container">
      <div className="dashboard-grid">
        
        <div className="page-card profile-card">
          <div className="profile-header">
            <div className="avatar">
              {currentUser?.email ? currentUser.email.charAt(0).toUpperCase() : "U"}
            </div>
            <div>
              <h2>Welcome Back!</h2>
              <p className="user-email">{currentUser?.email}</p>
            </div>
          </div>

          {error && <div className="error-msg">{error}</div>}

          <div className="profile-actions">
            <Link to="/forgot-password" className="btn-secondary-custom dark-text">
              Update Password
            </Link>
            <button onClick={handleLogout} className="btn-danger">
              Log Out
            </button>
          </div>
        </div>

        <div className="page-card rewards-card">
          <h3>Brew Rewards Loyalty</h3>
          <div className="points-badge">
            <span className="points-number">120</span>
            <span className="points-label">Beans Earned</span>
          </div>
          <p>You are only <strong>30 beans</strong> away from a free handcrafted beverage!</p>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: "80%" }}></div>
          </div>
        </div>

        <div className="page-card orders-card">
          <h3>Recent Orders</h3>
          {recentOrders.length > 0 ? (
            <ul className="order-list">
              {recentOrders.map((order) => (
                <li key={order.id} className="order-item">
                  <div>
                    <strong>{order.item}</strong>
                    <span className="order-date">{order.date} • {order.id}</span>
                  </div>
                  <span className="order-total">{order.total}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p>No recent orders found.</p>
          )}
          <Link to="/menu" className="btn-primary" style={{ display: "inline-block", marginTop: "15px", textAlign: "center", textDecoration: "none" }}>
            Order Online Now
          </Link>
        </div>

      </div>
    </div>
  );
}