import React, { useState } from 'react';
import './fullstack.css';

const API_URL = process.env.REACT_APP_API_URL || 'https://bullsworth-college-backend.onrender.com';

export default function Signup() {
  const [firstname, setFirstname] = useState('');
  const [lastname, setLastname] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!firstname || !lastname || !email || !password || !confirmPassword) {
      setMessage('Please complete all required fields.');
      return;
    }

    if (password !== confirmPassword) {
      setMessage('Passwords do not match.');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/user/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstname,
          lastname,
          email,
          phone,
          password,
          confirmpassword: confirmPassword,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setMessage(data.message || 'Registration failed.');
        return;
      }

      setStatus('Account created successfully. Redirecting to login...');
      setMessage('');
      window.setTimeout(() => {
        window.location.href = '/fullstack/login';
      }, 1200);
    } catch (error) {
      setMessage('Unable to reach the server. Please try again later.');
    }
  };

  return (
    <div className="page page--auth">
      <div className="auth-card auth-card--wide">
        <img src="/fullstack/logo.png" alt="BULLSWORTH Logo" className="auth-logo" />
        <h1>Create Account</h1>
        <p>Register as a student or faculty member to access the full portal.</p>
        <form onSubmit={handleSubmit} className="form">
          <div className="form-row-2col">
            <label>
              First Name
              <input
                type="text"
                placeholder="First name"
                value={firstname}
                onChange={(event) => setFirstname(event.target.value)}
                required
              />
            </label>
            <label>
              Last Name
              <input
                type="text"
                placeholder="Last name"
                value={lastname}
                onChange={(event) => setLastname(event.target.value)}
                required
              />
            </label>
          </div>

          <div className="form-row-2col">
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
            <label>
              Phone Number
              <input
                type="tel"
                placeholder="+91 12345 67890"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
              />
            </label>
          </div>

          <div className="form-row-2col">
            <label>
              Password
              <input
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </label>
            <label>
              Confirm Password
              <input
                type="password"
                placeholder="Repeat password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                required
              />
            </label>
          </div>
          <p className={`form-message ${status ? 'form-message--success' : ''}`}>{status || message}</p>
          <button type="submit" className="btn btn--primary">Sign Up</button>
        </form>
        <div className="auth-links">
          <a href="/fullstack/login">Already have an account? Login</a>
        </div>
      </div>
    </div>
  );
}
