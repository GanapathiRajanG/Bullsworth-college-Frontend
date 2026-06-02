import React from 'react';
import './fullstack.css';

export default function FAQ() {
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
          <h1>Frequently Asked Questions</h1>
          <div className="faq-item">
            <h3>How do I reset my password?</h3>
            <p>Click the Forgot Password button on the login page and enter your email address.</p>
          </div>
          <div className="faq-item">
            <h3>Can I view department details?</h3>
            <p>Yes, go to the Departments page after login to see the available departments.</p>
          </div>
          <div className="faq-item">
            <h3>Is this site ready for real student use?</h3>
            <p>This is an initial website prototype built with HTML and CSS only.</p>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <p>© 2026 BULLSWORTH College of Engineering</p>
          <nav className="footer-nav">
            <a href="/fullstack/privacy">Privacy Policy</a>
            <a href="/fullstack/terms">Terms & Conditions</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
