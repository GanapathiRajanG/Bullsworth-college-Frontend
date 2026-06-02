import React from 'react';
import './fullstack.css';

export default function ForgotPassword() {
  return (
    <div className="page page--auth">
      <div className="auth-card">
        <img src="/fullstack/logo.png" alt="BULLSWORTH Logo" className="auth-logo" />
        <h1>Forgot Password</h1>
        <p>Enter your email to receive password reset instructions.</p>
        <form action="/fullstack/index" className="form">
          <label>
            Email
            <input type="email" placeholder="you@example.com" required />
          </label>
          <button type="submit" className="btn btn--secondary">Send Reset Link</button>
        </form>
        <div className="auth-links">
          <a href="/fullstack/index">Back to Login</a>
        </div>
      </div>
    </div>
  );
}
