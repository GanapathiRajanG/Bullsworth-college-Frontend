import React from 'react';
import './fullstack.css';

export default function About() {
  return (
    <div>
      <header className="site-header">
        <div className="container header-inner">
          <a href="/fullstack/home" className="brand"><img src="/fullstack/logo.png" alt="BULLSWORTH Logo" className="brand-logo" /><span>BULLSWORTH College of Engineering</span></a>
          <nav className="nav">
            <a href="/fullstack/home">Home</a>
            <a href="/fullstack/departments">Departments</a>
            <a href="/fullstack/contact">Contact</a>
            <a href="/fullstack/admin">Admin Panel</a>
          </nav>
        </div>
      </header>
      <main className="container page-content">
        <section className="section-box">
          <h1>About BULLSWORTH College of Engineering</h1>
          <p>Welcome to <strong>BULLSWORTH College of Engineering</strong>, where tradition meets tomorrow's technology. We are a premier institution dedicated to shaping the future of engineering, technology, and applied sciences.</p>
          <p>At BULLSWORTH, we believe in pushing the boundaries of what is possible. Our campus is a thriving hub of innovation, bringing together brilliant minds, experienced faculty, and state-of-the-art facilities to create an environment where theoretical knowledge is transformed into real-world solutions.</p>
        </section>
        <section className="section-box">
          <h2>Why Choose BULLSWORTH?</h2>
          <ul className="mission-list">
            <li><strong>Academic Excellence:</strong> We offer a comprehensive curriculum that bridges the gap between classic engineering principles and modern technological demands, from mechanical and civil engineering to advanced software and database architecture.</li>
            <li><strong>Innovation Labs:</strong> Our campus is equipped with cutting-edge laboratories, maker spaces, and computing centers designed to give students practical, hands-on experience with industry-standard tools.</li>
            <li><strong>Expert Faculty:</strong> Our professors are more than just educators; they are industry veterans and active researchers dedicated to mentoring students both inside and outside the classroom.</li>
            <li><strong>Vibrant Campus Life:</strong> Beyond academics, BULLSWORTH boasts a diverse and active student body with numerous technical clubs, hackathons, and professional development organizations.</li>
          </ul>
        </section>
        <section className="section-box">
          <h2>Our Core Values</h2>
          <ul className="mission-list">
            <li><strong>Innovation:</strong> Constantly seeking new and better ways to solve complex problems.</li>
            <li><strong>Integrity:</strong> Upholding the highest ethical standards in research, development, and professional conduct.</li>
            <li><strong>Excellence:</strong> Striving for the highest quality in education and engineering practice.</li>
          </ul>
        </section>
        <section className="section-box">
          <h2>Our Mission</h2>
          <ul className="mission-list">
            <li>Providing outcome and value based engineering education.</li>
            <li>Nurturing research and entrepreneurial culture.</li>
            <li>Enabling students to be industry ready and fulfil their career aspirations.</li>
            <li>Grooming students through behavioral and leadership training programs.</li>
            <li>Making students socially responsible.</li>
          </ul>
        </section>
        <section className="section-box">
          <h2>College Leadership</h2>
          <div className="info-grid">
            <article>
              <h3>Chairman</h3>
              <p>Mr. G. Ganapathi Rajan</p>
            </article>
            <article>
              <h3>Director</h3>
              <p>Mr. R. Aurthor Morgan</p>
            </article>
            <article>
              <h3>Principal</h3>
              <p>Mr. J. Ralph</p>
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
            <a href="/fullstack/terms">Terms & Conditions</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
