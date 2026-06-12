import React from 'react';
import './fullstack.css';
import Header from './Header';
import { 
  Shield, 
  Eye, 
  Lock, 
  Server, 
  Mail, 
  Phone, 
  ArrowRight
} from 'lucide-react';

export default function Privacy() {
  return (
    <div>
      <Header />
      <main className="container page-content">
        {/* Hero Cover section */}
        <section className="hero-card" style={{ textAlign: 'center', background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)', padding: '4rem 2rem' }}>
          <Shield size={56} color="var(--primary)" style={{ marginBottom: '1rem' }} />
          <h1 style={{ fontSize: '2.8rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '0.5rem' }}>Privacy Policy</h1>
          <p style={{ margin: '1rem auto 0', fontSize: '1.2rem', maxWidth: '800px', color: 'var(--muted)', lineHeight: '1.7' }}>
            Learn how student and faculty information is handled, secured, and utilized on the BULLSWORTH College portal.
          </p>
        </section>

        {/* Dual Layout Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem', marginBottom: '3.5rem', alignItems: 'start' }}>
          
          {/* Left Column: Privacy Clauses */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            <article className="table-card" style={{ padding: '2rem', borderRadius: '24px' }}>
              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', flexShrink: 0 }}>
                  <Eye size={22} />
                </div>
                <div>
                  <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.25rem', color: 'var(--primary)' }}>1. Data Collection</h3>
                  <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: '1.7', margin: 0 }}>
                    We collect the minimum required data to support the portal systems. This includes user identifiers, credentials, contact information, academic details, and course registration metrics necessary for running our student-faculty management platform.
                  </p>
                </div>
              </div>
            </article>

            <article className="table-card" style={{ padding: '2rem', borderRadius: '24px' }}>
              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', flexShrink: 0 }}>
                  <Lock size={22} />
                </div>
                <div>
                  <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.25rem', color: 'var(--primary)' }}>2. How We Use Data</h3>
                  <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: '1.7', margin: 0 }}>
                    Personal information is used only for authentication, authorization, and communication within the academic portal. Student statistics (like grades, GPA, and fees) and faculty timetables are processed locally to render personalized dashboards.
                  </p>
                </div>
              </div>
            </article>

            <article className="table-card" style={{ padding: '2rem', borderRadius: '24px' }}>
              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', flexShrink: 0 }}>
                  <Server size={22} />
                </div>
                <div>
                  <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.25rem', color: 'var(--primary)' }}>3. Sharing & Protection</h3>
                  <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: '1.7', margin: 0 }}>
                    Data is not shared with third parties in this prototype system. Personal information is safeguarded locally using industry-standard mock token signatures and security validation practices.
                  </p>
                </div>
              </div>
            </article>

          </div>

          {/* Right Column: Sidebar metadata & Contact */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Metadata Card */}
            <article className="table-card" style={{ padding: '2rem', borderRadius: '24px' }}>
              <h3 style={{ margin: '0 0 1.25rem', fontSize: '1.2rem', color: 'var(--primary)' }}>Policy Information</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                  <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Last Updated</span>
                  <span style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>June 12, 2026</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                  <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Scope</span>
                  <span style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>Portal & ERP Users</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                  <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Status</span>
                  <span style={{ color: '#047857', fontWeight: 'bold', fontSize: '0.9rem' }}>Active & Compliant</span>
                </div>
              </div>
            </article>

            {/* Support Box */}
            <article className="table-card" style={{ padding: '2rem', borderRadius: '24px' }}>
              <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.2rem', color: 'var(--primary)' }}>Privacy Questions?</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                If you have questions regarding data storage, credentials, or administrative details, reach out to the compliance office.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '1.75rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', flexShrink: 0 }}>
                    <Mail size={18} />
                  </div>
                  <div>
                    <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--muted)' }}>Email Address</span>
                    <span style={{ fontWeight: 'bold', fontSize: '0.95rem' }}>bullsworth.ac.in</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', flexShrink: 0 }}>
                    <Phone size={18} />
                  </div>
                  <div>
                    <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--muted)' }}>Phone Number</span>
                    <span style={{ fontWeight: 'bold', fontSize: '0.95rem' }}>+91-7111026688</span>
                  </div>
                </div>
              </div>

              <a 
                href="/fullstack/contact" 
                className="btn btn--primary" 
                style={{ 
                  width: '100%', 
                  padding: '0.85rem', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  gap: '0.5rem', 
                  fontSize: '0.95rem',
                  textDecoration: 'none'
                }}
              >
                Go to Contact Page <ArrowRight size={16} />
              </a>
            </article>

          </div>

        </div>
      </main>

      <footer className="site-footer" style={{ borderTop: '1px solid var(--border)', background: '#ffffff', padding: '1.5rem 0' }}>
        <div className="container footer-inner" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ color: 'var(--muted)', margin: 0 }}>© 2026 BULLSWORTH College of Engineering</p>
          <nav className="footer-nav" style={{ display: 'flex', gap: '1.25rem' }}>
            <a href="/fullstack/faq" style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>FAQ</a>
            <a href="/fullstack/terms" style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Terms & Conditions</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
