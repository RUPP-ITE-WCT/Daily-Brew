import React, { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="content-container">
      <div className="contact-wrapper">

        <div className="page-card contact-info-card">
          <h2>Get in Touch</h2>
          <p>Have questions, feedback, or catering inquiries? We'd love to hear from you!</p>

          <div className="info-item">
            <span className="info-icon">📍</span>
            <div>
              <strong>Address</strong>
              <p>Street 261, Phnom Penh 12156</p>
            </div>
          </div>

          <div className="info-item">
            <span className="info-icon">📞</span>
            <div>
              <strong>Phone</strong>
              <p>(023) 332233</p>
            </div>
          </div>

          <div className="info-item">
            <span className="info-icon">✉️</span>
            <div>
              <strong>Email</strong>
              <p>daily@coffeebrew.com</p>
            </div>
          </div>

          <div className="info-item">
            <span className="info-icon">⏰</span>
            <div>
              <strong>Hours</strong>
              <p>Mon - Fri: 6:30 AM - 8:00 PM</p>
              <p>Sat - Sun: 7:30 AM - 9:00 PM</p>
            </div>
          </div>
        </div>

        <div className="page-card contact-form-card">
          <h2>Send Us a Message</h2>

          {submitted ? (
            <div className="success-msg">
              <h3>Thank You! 🎉</h3>
              <p>Your message has been received. We'll get back to you shortly.</p>
              <button 
                className="btn-primary" 
                onClick={() => setSubmitted(false)}
                style={{ marginTop: "15px" }}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Your Name</label>
                <input type="text" placeholder="Jane Doe" required />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input type="email" placeholder="jane@example.com" required />
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea 
                  rows="5" 
                  placeholder="How can we help you?" 
                  required 
                ></textarea>
              </div>

              <button type="submit" className="btn-primary">
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}