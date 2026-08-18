import React, { useRef, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const emailRef = useRef();
  const passwordRef = useRef();
  const { login, currentUser } = useAuth();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (currentUser) {
      navigate("/dashboard");
    }
  }, [currentUser, navigate]);

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setError("");
      setLoading(true);
      await login(emailRef.current.value, passwordRef.current.value);
      navigate("/dashboard");
    } catch {
      setError("Failed to log in. Please check your email and password.");
    }

    setLoading(false);
  }

  return (
    <div className="auth-container">
      <h2>Log In</h2>

      {error && <div className="error-msg">{error}</div>}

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

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input 
            id="password" 
            type="password" 
            ref={passwordRef} 
            placeholder="••••••••" 
            required 
          />
        </div>

        <button disabled={loading} className="btn-primary" type="submit">
          {loading ? "Logging In..." : "Log In"}
        </button>
      </form>

      <div className="auth-links">
        <p>
          <Link to="/forgot-password">Forgot Password?</Link>
        </p>
        <p>
          Need an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}