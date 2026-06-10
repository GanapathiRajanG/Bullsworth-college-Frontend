import React from 'react';
import './fullstack.css';
import Header from './Header';

export default function Contact() {
  return (
    <div>
      <Header />
      <main className="container page-content">
        <section className="section-box">
          <h1>Contact Us</h1>
          <p>If you need assistance, please use the contact details below.</p>
          <p>Email: bullsworth.ac.in</p>
          <p>Phone: +91-7111026688</p>
          <p>Address: Palayamkottai, Tirunelveli</p>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <p>© 2026 BULLSWORTH College of Engineering</p>
          <nav className="footer-nav">
            <a href="/fullstack/privacy">Privacy Policy</a>
            <a href="/fullstack/faq">FAQ</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
