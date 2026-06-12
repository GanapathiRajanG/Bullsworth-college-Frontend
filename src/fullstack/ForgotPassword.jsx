import React, { useState } from 'react';
import './fullstack.css';

const API_URL = process.env.REACT_APP_API_URL || 'https://bullsworth-college-backend.onrender.com';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!email) {
      setMessage('Please enter your email address.');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/user/forgot-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();
      if (!response.ok) {
        setMessage(data.message || 'Unable to process request.');
        return;
      }

      setStatus('Password reset request sent. Please check your email.');
      setMessage('');
    } catch (error) {
      setMessage('Unable to reach the server. Please try again later.');
    }
  };

  return (
    <div className="page page--auth">
      <div className="auth-card">
        <img src="/fullstack/logo.png" alt="BULLSWORTH Logo" className="auth-logo" />
        <h1>Forgot Password</h1>
        <p>Enter your email to receive password reset instructions.</p>
        <form onSubmit={handleSubmit} className="form">
          <label>
            Email
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <p className={`form-message ${status ? 'form-message--success' : ''}`}>{status || message}</p>
          <button type="submit" className="btn btn--secondary">Send Reset Link</button>
        </form>
        <div className="auth-links">
          <a href="/fullstack/login">Back to Login</a>
        </div>
      </div>
    </div>
  );
}
