import React, { useEffect, useState } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Homepage from './fullstack/Homepage';
import About from './fullstack/About';
import Departments from './fullstack/Departments';
import Contact from './fullstack/Contact';
import Admin from './fullstack/Admin';
import FAQ from './fullstack/FAQ';
import ForgotPassword from './fullstack/ForgotPassword';
import Privacy from './fullstack/Privacy';
import Signup from './fullstack/Signup';
import Terms from './fullstack/Terms';
import Login from './fullstack/Login';

function App() {
  const [savedCredentials, setSavedCredentials] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('loginCredentials');
    if (stored) {
      try {
        setSavedCredentials(JSON.parse(stored));
      } catch (error) {
        console.warn('Failed to parse saved credentials', error);
      }
    }
  }, []);

  const handleLogin = (credentials) => {
    localStorage.setItem('loginCredentials', JSON.stringify(credentials));
    setSavedCredentials(credentials);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Login onLogin={handleLogin} savedCredentials={savedCredentials} />}
        />
        <Route path="/fullstack/home" element={<Homepage />} />
        <Route path="/fullstack/about" element={<About />} />
        <Route path="/fullstack/departments" element={<Departments />} />
        <Route path="/fullstack/contact" element={<Contact />} />
        <Route path="/fullstack/admin" element={<Admin />} />
        <Route path="/fullstack/faq" element={<FAQ />} />
        <Route path="/fullstack/forgot-password" element={<ForgotPassword />} />
        <Route path="/fullstack/privacy" element={<Privacy />} />
        <Route path="/fullstack/signup" element={<Signup />} />
        <Route path="/fullstack/terms" element={<Terms />} />
        <Route
          path="/fullstack/login"
          element={<Login onLogin={handleLogin} savedCredentials={savedCredentials} />}
        />
        <Route
          path="*"
          element={<Login onLogin={handleLogin} savedCredentials={savedCredentials} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
