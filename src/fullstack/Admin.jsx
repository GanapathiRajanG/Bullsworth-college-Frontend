import React from 'react';
import './fullstack.css';

export default function Admin() {
  return (
    <div>
      <header className="site-header">
        <div className="container header-inner">
          <a href="/fullstack/home" className="brand"><img src="/fullstack/logo.png" alt="BULLSWORTH Logo" className="brand-logo" /><span>BULLSWORTH College of Engineering</span></a>
          <nav className="nav">
            <a href="/fullstack/home">Home</a>
            <a href="/fullstack/about">About Us</a>
            <a href="/fullstack/departments">Departments</a>
            <a href="/fullstack/contact">Contact</a>
          </nav>
        </div>
      </header>
      <main className="container page-content">
        <section className="section-box">
          <h1>Admin Panel</h1>
          <p>This simple admin view organizes student, faculty, and department sections in one place.</p>
          <div className="admin-grid">
            <article className="admin-card">
              <h2>Students</h2>
              <p>View student records, enrollment status, and academic progress.</p>
            </article>
            <article className="admin-card">
              <h2>Faculty</h2>
              <p>Manage faculty assignments, contact details, and teaching departments.</p>
            </article>
            <article className="admin-card">
              <h2>Departments</h2>
              <p>Track department resources, programs, and administrative contacts.</p>
            </article>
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
