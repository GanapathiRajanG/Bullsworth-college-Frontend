import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './fullstack.css';

export default function Header() {
  const location = useLocation();

  const navLinks = [
    { label: 'Home', path: '/fullstack/home' },
    { label: 'Admission', path: '/fullstack/admission' },
    { label: 'ERP', path: '/fullstack/erp' },
    { label: 'Admin Panel', path: '/fullstack/admin' },
    { label: 'Departments', path: '/fullstack/departments' },
    { label: 'About Us', path: '/fullstack/about' },
    { label: 'Contact', path: '/fullstack/contact' },
  ];

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/fullstack/home" className="brand">
          <img src="/fullstack/logo.png" alt="BULLSWORTH Logo" className="brand-logo" />
          <span>BULLSWORTH College of Engineering</span>
        </Link>
        <nav className="nav">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
