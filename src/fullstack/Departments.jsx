import React from 'react';
import './fullstack.css';

export default function Departments() {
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
          <h1>Departments</h1>
          <div className="card-grid">
            <article className="card">
              <h2>Computer Science & Engineering (CSE)</h2>
              <p>Core computing and engineering curriculum focusing on software, systems, and applications.</p>
            </article>
            <article className="card">
              <h2>Information Technology (IT)</h2>
              <p>Information systems, networking, and IT infrastructure for modern business solutions.</p>
            </article>
            <article className="card">
              <h2>Artificial Intelligence and Data Science (AIDS)</h2>
              <p>Data analytics, machine learning, and intelligent systems for real-world insight.</p>
            </article>
            <article className="card">
              <h2>Artificial Intelligence and Machine Learning (AIML)</h2>
              <p>Advanced AI techniques, neural networks, and predictive model development.</p>
            </article>
            <article className="card">
              <h2>Electrical and Electronics Engineering (EEE)</h2>
              <p>Electrical circuits, electronics, and power systems for engineering innovation.</p>
            </article>
            <article className="card">
              <h2>Electrical and Communication Engineering (ECE)</h2>
              <p>Communication systems, signal processing, and electronic design.</p>
            </article>
            <article className="card">
              <h2>Computer and Communication Engineering (CCE)</h2>
              <p>Computing systems integrated with communication technologies and networking.</p>
            </article>
            <article className="card">
              <h2>Mechanical Engineering (ME)</h2>
              <p>Mechanical design, manufacturing, and engineering principles for industry applications.</p>
            </article>
          </div>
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
