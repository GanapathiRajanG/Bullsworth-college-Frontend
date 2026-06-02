import React from 'react';
import './fullstack.css';

export default function Homepage() {
  return (
    <div>
      <header className="site-header">
        <div className="container header-inner">
          <a href="/fullstack/home" className="brand"><img src="/fullstack/logo.png" alt="BULLSWORTH Logo" className="brand-logo" /><span>BULLSWORTH College of Engineering</span></a>
          <nav className="nav">
            <a href="/fullstack/about">About Us</a>
            <a href="/fullstack/departments">Departments</a>
            <a href="/fullstack/contact">Contact</a>
            <a href="/fullstack/admin">Admin Panel</a>
          </nav>
        </div>
      </header>
      <main className="container main-content">
        <section className="hero-card">
          <h1>Welcome to the BULLSWORTH College of Engineering</h1>
          <p>At BULLSWORTH College of Engineering, we deliver a world-class education driven by the relentless, unyielding spirit of the <strong>BULLS</strong>. We empower our students to charge through academic boundaries and build strong, innovative futures.</p>
          <div className="hero-actions">
            <a href="/fullstack/departments" className="btn btn--primary">Explore Departments</a>
            <a href="/fullstack/faq" className="btn btn--secondary">View FAQ</a>
          </div>
        </section>
        <section className="section-box campus-card">
          <h2>Our Campus</h2>
          <p>Here is how our campus looks like — a welcoming space for learning, community, and growth.</p>
          <img src="/fullstack/campus.png" alt="BULLSWORTH College campus" className="campus-image" />
        </section>
        <section className="info-grid">
          <article>
            <h2>Student Services</h2>
            <p>Access student records, class schedules, and department information in one place.</p>
          </article>
          <article>
            <h2>Faculty Support</h2>
            <p>Manage teaching assignments, department updates, and course material easily.</p>
          </article>
          <article>
            <h2>Administrative Tools</h2>
            <p>Review student and faculty data, manage departments, and maintain college policies.</p>
          </article>
        </section>
        <section className="section-box">
          <h2>Contact Us</h2>
          <p>Need help? Reach out to the college administration for support and guidance.</p>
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
            <a href="/fullstack/terms">Terms & Conditions</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
