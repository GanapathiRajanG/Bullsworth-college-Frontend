import React, { useEffect, useState } from 'react';
import './fullstack.css';

const API_URL = 'https://bullsworth-college-backend.onrender.com';

export default function Login({ onLogin, savedCredentials }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (savedCredentials?.email) setEmail(savedCredentials.email);
    if (savedCredentials?.password) setPassword(savedCredentials.password);
  }, [savedCredentials]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!email || !password) {
      setMessage('Please enter both User ID/Email and password.');
      return;
    }

    setMessage('Signing in...');
    setStatus('');

    try {
      const response = await fetch(`${API_URL}/api/user/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || 'Login failed.');
        return;
      }

      localStorage.setItem('bullsworthToken', data.token);
      localStorage.setItem('bullsworthUser', JSON.stringify(data.user));
      setStatus('Welcome back! Redirecting...');
      setMessage('');

      if (onLogin) onLogin({ email, password });

      window.setTimeout(() => {
        if (data.user.role === 'admin') {
          window.location.href = '/fullstack/admin';
        } else {
          window.location.href = '/fullstack/erp';
        }
      }, 800);
    } catch (error) {
      setMessage('Unable to reach the server. Please try again later.');
    }
  };

  return (
    <div className="page page--auth">
      <div className="auth-card">
        <img src="/fullstack/logo.png" alt="BULLSWORTH Logo" className="auth-logo" />
        <h1>College Portal</h1>
        <p>Sign in to continue to your college dashboard.</p>
        <form onSubmit={handleSubmit} className="form">
          <label>
            Roll No / Staff ID / Email
            <input
              id="loginEmail"
              type="text"
              placeholder="e.g., 24CS001, BWC001, or Email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="username"
            />
          </label>
          <label>
            Password
            <input
              id="loginPassword"
              type="password"
              placeholder="Enter your password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
            />
          </label>
          <p className={`form-message ${status ? 'form-message--success' : ''}`}>{status || message}</p>
          <button type="submit" className="btn btn--primary">Login</button>
        </form>
        <div className="auth-links">
          <a href="/fullstack/forgot-password">Forgot Password?</a>
          <a href="/fullstack/signup">Create an account</a>
        </div>
      </div>
    </div>
  );
}
