import React from 'react';
import './fullstack.css';

export default function Signup() {
  return (
    <div className="page page--auth">
      <div className="auth-card">
        <img src="/fullstack/logo.png" alt="BULLSWORTH Logo" className="auth-logo" />
        <h1>Create Account</h1>
        <p>Register as a student or faculty member.</p>
        <form action="/fullstack/home" className="form">
          <label>
            Full Name
            <input id="signupName" type="text" placeholder="Your full name" required />
          </label>
          <label>
            Email
            <input id="signupEmail" type="email" placeholder="you@example.com" required />
          </label>
          <label>
            Password
            <input id="signupPassword" type="password" placeholder="Create a password" required />
          </label>
          <label>
            Confirm Password
            <input id="signupConfirmPassword" type="password" placeholder="Repeat password" required />
          </label>
          <p className="form-message" id="signupMessage"></p>
          <button type="submit" className="btn btn--primary">Sign Up</button>
        </form>
        <div className="auth-links">
          <a href="/fullstack/index">Already have an account? Login</a>
        </div>
      </div>
    </div>
  );
}
