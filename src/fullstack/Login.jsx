import React, { useEffect, useState } from 'react';
import './fullstack.css';

export default function Login({ onLogin, savedCredentials }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (savedCredentials?.email) {
      setEmail(savedCredentials.email);
    }
    if (savedCredentials?.password) {
      setPassword(savedCredentials.password);
    }
  }, [savedCredentials]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email || !password) {
      setMessage('Please enter both email and password.');
      return;
    }

    const credentials = { email, password };
    if (onLogin) {
      onLogin(credentials);
    } else {
      localStorage.setItem('loginCredentials', JSON.stringify(credentials));
    }

    setMessage('Login credentials saved in local storage.');
    window.location.href = '/fullstack/home';
  };

  return (
    <div className="page page--auth">
      <div className="auth-card">
        <img src="/fullstack/logo.png" alt="BULLSWORTH Logo" className="auth-logo" />
        <h1>College Portal</h1>
        <p>Sign in to continue to your college dashboard.</p>
        <form onSubmit={handleSubmit} className="form">
          <label>
            Email
            <input
              id="loginEmail"
              type="email"
              placeholder="you@example.com"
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
          <p className="form-message">{message}</p>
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
