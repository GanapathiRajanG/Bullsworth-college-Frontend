import React from 'react';
import './fullstack.css';
import Header from './Header';

export default function Terms() {
  return (
    <div>
      <Header />
      <main className="container page-content">
        <section className="section-box">
          <h1>Terms & Conditions</h1>
          <p>By using this site, you agree to use the prototype responsibly and follow college policies.</p>
          <ul>
            <li>The site is intended for demonstration purposes only.</li>
            <li>All information entered should be accurate and honest.</li>
            <li>Unauthorized access or misuse is prohibited.</li>
          </ul>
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
