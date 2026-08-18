import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ForgetPassword() {
  const emailRef = useRef();
  const { resetPassword } = useAuth();
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setMessage("");
      setError("");
      setLoading(true);
      await resetPassword(emailRef.current.value);
      setMessage("Check your inbox for further instructions.");
    } catch {
      setError("Failed to reset password. Please check if the email is correct.");
    }

    setLoading(false);
  }

  return (
    <div className="auth-container">
      <h2>Password Reset</h2>
      <p style={{ textAlign: "center", color: "var(--text-muted)", marginBottom: "20px", fontSize: "0.95rem" }}>
        Enter your email address and we'll send you a link to reset your password.
      </p>

      {error && <div className="error-msg">{error}</div>}
      {message && <div className="success-msg" style={{ marginBottom: "15px" }}>{message}</div>}

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input 
            id="email" 
            type="email" 
            ref={emailRef} 
            placeholder="name@example.com" 
            required 
          />
        </div>

        <button disabled={loading} className="btn-primary" type="submit">
          {loading ? "Sending..." : "Reset Password"}
        </button>
      </form>

      <div className="auth-links">
        <p>
          Remembered your password? <Link to="/login">Log In</Link>
        </p>
        <p>
          Need an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}