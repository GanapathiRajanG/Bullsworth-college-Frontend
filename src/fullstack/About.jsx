import React from 'react';
import './fullstack.css';
import Header from './Header';
import { 
  GraduationCap, 
  Compass, 
  Target, 
  Award, 
  Shield, 
  CheckCircle
} from 'lucide-react';

export default function About() {
  return (
    <div>
      <Header />
      <main className="container page-content">
        {/* Hero Cover section */}
        <section className="hero-card" style={{ textAlign: 'center', background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)', padding: '4rem 2rem' }}>
          <GraduationCap size={56} color="var(--primary)" style={{ marginBottom: '1rem' }} />
          <h1 style={{ fontSize: '2.8rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '0.5rem' }}>About BULLSWORTH</h1>
          <p style={{ margin: '1rem auto 0', fontSize: '1.2rem', maxWidth: '800px', color: 'var(--muted)', lineHeight: '1.7' }}>
            Where academic tradition meets state-of-the-art innovation. Bridging the gap between fundamental concepts and real-world industrial impact.
          </p>
        </section>

        {/* Quick Stats Grid */}
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '3.5rem' }}>
          <article className="metric-card" style={{ textAlign: 'center', padding: '1.75rem', borderRadius: '20px' }}>
            <h3 style={{ margin: 0, color: 'var(--muted)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Founded</h3>
            <p style={{ fontSize: '2.2rem', fontWeight: 'bold', margin: '0.5rem 0 0', color: 'var(--primary)' }}>2012</p>
          </article>
          <article className="metric-card" style={{ textAlign: 'center', padding: '1.75rem', borderRadius: '20px' }}>
            <h3 style={{ margin: 0, color: 'var(--muted)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Centres of Excellence</h3>
            <p style={{ fontSize: '2.2rem', fontWeight: 'bold', margin: '0.5rem 0 0', color: 'var(--primary)' }}>15+</p>
          </article>
          <article className="metric-card" style={{ textAlign: 'center', padding: '1.75rem', borderRadius: '20px' }}>
            <h3 style={{ margin: 0, color: 'var(--muted)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Faculty</h3>
            <p style={{ fontSize: '2.2rem', fontWeight: 'bold', margin: '0.5rem 0 0', color: 'var(--primary)' }}>150+</p>
          </article>
          <article className="metric-card" style={{ textAlign: 'center', padding: '1.75rem', borderRadius: '20px' }}>
            <h3 style={{ margin: 0, color: 'var(--muted)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Placement Rate</h3>
            <p style={{ fontSize: '2.2rem', fontWeight: 'bold', margin: '0.5rem 0 0', color: 'var(--primary)' }}>100%</p>
          </article>
        </section>

        {/* Dual Columns (Mission & Core Objectives) */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', marginBottom: '3.5rem' }}>
          <article className="table-card" style={{ padding: '2.25rem', borderRadius: '24px' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', margin: '0 0 1rem', color: 'var(--primary)', fontSize: '1.4rem' }}>
              <Compass size={26} color="var(--primary)" /> Our Mission
            </h3>
            <p style={{ color: 'var(--muted)', marginBottom: '1.5rem', fontSize: '0.98rem' }}>Our mission guides our daily focus on student success and value-based integration.</p>
            <ul style={{ paddingLeft: 0, listStyle: 'none', margin: 0 }}>
              <li style={{ marginBottom: '1rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start', fontSize: '0.95rem' }}>
                <span style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '1.1rem' }}>✓</span> 
                <span>Providing outcome and value-based engineering education.</span>
              </li>
              <li style={{ marginBottom: '1rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start', fontSize: '0.95rem' }}>
                <span style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '1.1rem' }}>✓</span> 
                <span>Nurturing a strong culture of research and entrepreneurial growth.</span>
              </li>
              <li style={{ marginBottom: '1rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start', fontSize: '0.95rem' }}>
                <span style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '1.1rem' }}>✓</span> 
                <span>Enabling students to be industry-ready and fulfill career goals.</span>
              </li>
              <li style={{ marginBottom: '1rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start', fontSize: '0.95rem' }}>
                <span style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '1.1rem' }}>✓</span> 
                <span>Grooming leaders through active behavioral and corporate training.</span>
              </li>
            </ul>
          </article>

          <article className="table-card" style={{ padding: '2.25rem', borderRadius: '24px' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', margin: '0 0 1rem', color: 'var(--primary)', fontSize: '1.4rem' }}>
              <Target size={26} color="var(--primary)" /> Why Choose Us?
            </h3>
            <p style={{ color: 'var(--muted)', marginBottom: '1.5rem', fontSize: '0.98rem' }}>We deliver high-impact academic experiences that lead to global technology careers.</p>
            <ul style={{ paddingLeft: 0, listStyle: 'none', margin: 0 }}>
              <li style={{ marginBottom: '1rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start', fontSize: '0.95rem' }}>
                <span style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '1.1rem' }}>✓</span> 
                <span><strong>Academic Excellence:</strong> Bridging core engineering concepts with modern tech.</span>
              </li>
              <li style={{ marginBottom: '1rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start', fontSize: '0.95rem' }}>
                <span style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '1.1rem' }}>✓</span> 
                <span><strong>Innovation Labs:</strong> Experiencing industry-standard tools and Centers of Excellence.</span>
              </li>
              <li style={{ marginBottom: '1rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start', fontSize: '0.95rem' }}>
                <span style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '1.1rem' }}>✓</span> 
                <span><strong>Expert Mentors:</strong> Veteran faculty and active researchers guiding your career.</span>
              </li>
              <li style={{ marginBottom: '1rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start', fontSize: '0.95rem' }}>
                <span style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '1.1rem' }}>✓</span> 
                <span><strong>Vibrant Campus Life:</strong> Professional technical clubs, hackathons, and sports.</span>
              </li>
            </ul>
          </article>
        </div>

        {/* Core Values Section */}
        <section className="section-box" style={{ marginBottom: '3.5rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '2rem' }}>Our Core Value Pillars</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            <article className="metric-card" style={{ padding: '2.25rem', borderTop: '4px solid var(--primary)', borderRadius: '20px' }}>
              <Award size={38} color="var(--primary)" style={{ marginBottom: '0.75rem' }} />
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Innovation</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.92rem', lineHeight: '1.6' }}>Constantly seeking new, smarter ways to solve complex problems and design tomorrow's technology systems.</p>
            </article>
            <article className="metric-card" style={{ padding: '2.25rem', borderTop: '4px solid #10b981', borderRadius: '20px' }}>
              <Shield size={38} color="#10b981" style={{ marginBottom: '0.75rem' }} />
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Integrity</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.92rem', lineHeight: '1.6' }}>Upholding the highest moral and ethical principles in academic learning, scientific research, and code of conduct.</p>
            </article>
            <article className="metric-card" style={{ padding: '2.25rem', borderTop: '4px solid #f59e0b', borderRadius: '20px' }}>
              <CheckCircle size={38} color="#f59e0b" style={{ marginBottom: '0.75rem' }} />
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Excellence</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.92rem', lineHeight: '1.6' }}>Striving for the highest quality of academic performance and professional engineering practice.</p>
            </article>
          </div>
        </section>

        {/* College Leadership Section */}
        <section className="section-box" style={{ marginBottom: '2rem' }}>
          <h2 style={{ textAlign: 'center', fontSize: '1.8rem', fontWeight: 800, marginBottom: '2.5rem' }}>College Leadership</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            <article className="table-card" style={{ padding: '2rem 1.5rem', textAlign: 'center', borderRadius: '24px' }}>
              <img 
                src="/fullstack/Chairman.png" 
                alt="Mr. G. Ganapathi Rajan" 
                style={{ 
                  width: '90px', 
                  height: '90px', 
                  borderRadius: '50%', 
                  objectFit: 'cover', 
                  margin: '0 auto 1.25rem', 
                  boxShadow: '0 8px 16px rgba(0, 0, 0, 0.1)',
                  border: '3px solid var(--border)'
                }} 
              />
              <h3 style={{ margin: '0 0 0.25rem', fontSize: '1.2rem' }}>Mr. G. Ganapathi Rajan</h3>
              <span className="department-tag" style={{ margin: '0.5rem auto 1rem', display: 'inline-block', background: '#eff6ff', color: 'var(--primary)' }}>Chairman</span>
              <p style={{ color: 'var(--muted)', fontSize: '0.88rem', lineHeight: '1.6', margin: 0 }}>Providing strategic direction and vision to establish global benchmarks in engineering education.</p>
            </article>

            <article className="table-card" style={{ padding: '2rem 1.5rem', textAlign: 'center', borderRadius: '24px' }}>
              <img 
                src="/fullstack/Director.png" 
                alt="Mr. R. Aurthor Morgan" 
                style={{ 
                  width: '90px', 
                  height: '90px', 
                  borderRadius: '50%', 
                  objectFit: 'cover', 
                  margin: '0 auto 1.25rem', 
                  boxShadow: '0 8px 16px rgba(0, 0, 0, 0.1)',
                  border: '3px solid var(--border)'
                }} 
              />
              <h3 style={{ margin: '0 0 0.25rem', fontSize: '1.2rem' }}>Mr. R. Aurthor Morgan</h3>
              <span className="department-tag" style={{ margin: '0.5rem auto 1rem', display: 'inline-block', background: '#ecfdf5', color: '#047857' }}>Director</span>
              <p style={{ color: 'var(--muted)', fontSize: '0.88rem', lineHeight: '1.6', margin: 0 }}>Driving industrial partnerships, state-of-the-art labs, and corporate relations for student success.</p>
            </article>

            <article className="table-card" style={{ padding: '2rem 1.5rem', textAlign: 'center', borderRadius: '24px' }}>
              <img 
                src="/fullstack/Principal.png" 
                alt="Mr. J. Ralph" 
                style={{ 
                  width: '90px', 
                  height: '90px', 
                  borderRadius: '50%', 
                  objectFit: 'cover', 
                  margin: '0 auto 1.25rem', 
                  boxShadow: '0 8px 16px rgba(0, 0, 0, 0.1)',
                  border: '3px solid var(--border)'
                }} 
              />
              <h3 style={{ margin: '0 0 0.25rem', fontSize: '1.2rem' }}>Mr. J. Ralph</h3>
              <span className="department-tag" style={{ margin: '0.5rem auto 1rem', display: 'inline-block', background: '#fffbeb', color: '#b45309' }}>Principal</span>
              <p style={{ color: 'var(--muted)', fontSize: '0.88rem', lineHeight: '1.6', margin: 0 }}>Overseeing academic operations, curriculum design, research initiatives, and student development.</p>
            </article>
          </div>
        </section>
      </main>

      <footer className="site-footer" style={{ borderTop: '1px solid var(--border)', background: '#ffffff', padding: '1.5rem 0' }}>
        <div className="container footer-inner" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ color: 'var(--muted)', margin: 0 }}>© 2026 BULLSWORTH College of Engineering</p>
          <nav className="footer-nav" style={{ display: 'flex', gap: '1.25rem' }}>
            <a href="/fullstack/privacy" style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Privacy Policy</a>
            <a href="/fullstack/faq" style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>FAQ</a>
            <a href="/fullstack/terms" style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Terms & Conditions</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
