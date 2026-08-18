import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const [submitted, setSubmitted] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card");

  const { cart, subtotal, tax, total, updateQuantity, removeFromCart, clearCart } = useCart();

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    clearCart();
  };

  if (submitted) {
    return (
      <div className="content-container">
        <div className="page-card success-msg-card">
          <div className="success-icon">☕</div>
          <h2>Order Confirmed!</h2>
          <p>Thank you for your order. We're getting your brew ready!</p>
          <div className="order-number-badge">
            Order ID: <strong>#DB-9402</strong>
          </div>
          <p style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>
            Estimated Pickup/Delivery Time: <strong>15–20 mins</strong>
          </p>
          <Link to="/" className="btn-primary" style={{ display: "inline-block", marginTop: "20px", textDecoration: "none" }}>
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="content-container">
        <div className="page-card" style={{ textAlign: "center", padding: "40px 20px" }}>
          <h2>Your cart is empty ☕</h2>
          <p style={{ color: "var(--text-muted)", margin: "15px 0" }}>
            Looks like you haven't added any beverages or pastries to your order yet.
          </p>
          <Link to="/menu" className="btn-primary" style={{ display: "inline-block", textDecoration: "none" }}>
            Browse Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="content-container">
      <h2 style={{ color: "var(--primary-color)", marginBottom: "20px" }}>Checkout</h2>
      <div className="checkout-wrapper">
        
        <div className="page-card">
          <h3>Contact & Pickup Details</h3>
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" placeholder="Jane Doe" required />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" placeholder="(123) 456-7890" required />
            </div>

            <div className="form-group">
              <label>Order Type</label>
              <select className="form-select">
                <option value="pickup">In-Store Pickup</option>
                <option value="delivery">Local Delivery</option>
              </select>
            </div>

            <h3 style={{ marginTop: "20px" }}>Payment Method</h3>
            <div className="payment-options">
              <label className={`payment-option ${paymentMethod === 'card' ? 'selected' : ''}`}>
                <input 
                  type="radio" 
                  name="payment" 
                  value="card" 
                  checked={paymentMethod === 'card'} 
                  onChange={() => setPaymentMethod('card')} 
                />
                Credit / Debit Card
              </label>
              <label className={`payment-option ${paymentMethod === 'store' ? 'selected' : ''}`}>
                <input 
                  type="radio" 
                  name="payment" 
                  value="store" 
                  checked={paymentMethod === 'store'} 
                  onChange={() => setPaymentMethod('store')} 
                />
                Pay at Counter
              </label>
            </div>

            {paymentMethod === 'card' && (
              <div className="card-fields">
                <div className="form-group">
                  <label>Card Number</label>
                  <input type="text" placeholder="4532 •••• •••• 8892" required />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Expiry Date</label>
                    <input type="text" placeholder="MM/YY" required />
                  </div>
                  <div className="form-group">
                    <label>CVC</label>
                    <input type="text" placeholder="123" required />
                  </div>
                </div>
              </div>
            )}

            <button type="submit" className="btn-primary" style={{ marginTop: "20px" }}>
              Place Order (${total.toFixed(2)})
            </button>
          </form>
        </div>

        <div className="page-card order-summary-card">
          <h3>Order Summary</h3>
          <ul className="checkout-item-list">
            {cart.map((item) => (
              <li key={item.id} className="checkout-item">
                <div className="item-details">
                  <strong>{item.name}</strong>
                  <div className="qty-controls" style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "4px" }}>
                    <button 
                      type="button" 
                      onClick={() => updateQuantity(item.id, -1)}
                      style={{ padding: "2px 8px", cursor: "pointer" }}
                    >
                      -
                    </button>
                    <span className="qty-badge">x{item.qty}</span>
                    <button 
                      type="button" 
                      onClick={() => updateQuantity(item.id, 1)}
                      style={{ padding: "2px 8px", cursor: "pointer" }}
                    >
                      +
                    </button>
                    <button 
                      type="button" 
                      onClick={() => removeFromCart(item.id)}
                      style={{ background: "none", border: "none", color: "var(--error-color)", cursor: "pointer", fontSize: "0.8rem", marginLeft: "6px" }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <span style={{ fontWeight: "600" }}>${(item.price * item.qty).toFixed(2)}</span>
              </li>
            ))}
          </ul>

          <div className="summary-totals">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Estimated Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="summary-row total-row">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}