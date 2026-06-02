import React from 'react';
import './fullstack.css';

export default function Privacy() {
  return (
    <div>
      <header className="site-header">
        <div className="container header-inner">
          <a href="/fullstack/home" className="brand"><img src="/fullstack/logo.png" alt="BULLSWORTH Logo" className="brand-logo" /><span>BULLSWORTH College of Engineering</span></a>
          <nav className="nav">
            <a href="/fullstack/home">Home</a>
            <a href="/fullstack/about">About Us</a>
            <a href="/fullstack/contact">Contact</a>
            <a href="/fullstack/admin">Admin Panel</a>
          </nav>
        </div>
      </header>
      <main className="container page-content">
        <section className="section-box">
          <h1>Privacy Policy</h1>
          <p>This page explains how student and faculty information is handled on the site.</p>
          <ul>
            <li>We collect the minimum required data to support the portal.</li>
            <li>Personal information is used only for authentication and communication.</li>
            <li>Data is not shared with third parties in this prototype.</li>
          </ul>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <p>© 2026 BULLSWORTH College of Engineering</p>
          <nav className="footer-nav">
            <a href="/fullstack/faq">FAQ</a>
            <a href="/fullstack/terms">Terms & Conditions</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
