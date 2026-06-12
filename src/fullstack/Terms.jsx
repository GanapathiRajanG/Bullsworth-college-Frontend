import React from 'react';
import './fullstack.css';
import Header from './Header';
import { 
  FileText, 
  Cpu, 
  UserCheck, 
  AlertTriangle, 
  Mail, 
  Phone, 
  ArrowRight
} from 'lucide-react';

export default function Terms() {
  return (
    <div>
      <Header />
      <main className="container page-content">
        {/* Hero Cover section */}
        <section className="hero-card" style={{ textAlign: 'center', background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)', padding: '4rem 2rem' }}>
          <FileText size={56} color="var(--primary)" style={{ marginBottom: '1rem' }} />
          <h1 style={{ fontSize: '2.8rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '0.5rem' }}>Terms & Conditions</h1>
          <p style={{ margin: '1rem auto 0', fontSize: '1.2rem', maxWidth: '800px', color: 'var(--muted)', lineHeight: '1.7' }}>
            Understand the rules, user guidelines, and terms of use governing the BULLSWORTH College academic portal.
          </p>
        </section>

        {/* Dual Layout Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem', marginBottom: '3.5rem', alignItems: 'start' }}>
          
          {/* Left Column: Terms Clauses */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            <article className="table-card" style={{ padding: '2rem', borderRadius: '24px' }}>
              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', flexShrink: 0 }}>
                  <Cpu size={22} />
                </div>
                <div>
                  <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.25rem', color: 'var(--primary)' }}>1. Prototype Intention</h3>
                  <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: '1.7', margin: 0 }}>
                    This portal system is built and intended for demonstration and prototype evaluation purposes only. All database records (students, teachers, academic scores, timetables) are either simulated locally or populated through seeder data routines.
                  </p>
                </div>
              </div>
            </article>

            <article className="table-card" style={{ padding: '2rem', borderRadius: '24px' }}>
              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', flexShrink: 0 }}>
                  <UserCheck size={22} />
                </div>
                <div>
                  <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.25rem', color: 'var(--primary)' }}>2. Account Accuracy</h3>
                  <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: '1.7', margin: 0 }}>
                    By creating or utilizing accounts on this platform, you agree that all information supplied is accurate and honest. Maintaining active account status requires compliance with standard institutional codes of conduct.
                  </p>
                </div>
              </div>
            </article>

            <article className="table-card" style={{ padding: '2rem', borderRadius: '24px' }}>
              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', flexShrink: 0 }}>
                  <AlertTriangle size={22} />
                </div>
                <div>
                  <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.25rem', color: 'var(--primary)' }}>3. Prohibited Misuse</h3>
                  <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: '1.7', margin: 0 }}>
                    Unauthorized access, scanning for vulnerabilities, password brute-forcing, or data tampering is strictly prohibited. The administration retains full authority to ban accounts found breaching these terms.
                  </p>
                </div>
              </div>
            </article>

          </div>

          {/* Right Column: Sidebar metadata & Contact */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Metadata Card */}
            <article className="table-card" style={{ padding: '2rem', borderRadius: '24px' }}>
              <h3 style={{ margin: '0 0 1.25rem', fontSize: '1.2rem', color: 'var(--primary)' }}>Terms Summary</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                  <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Last Updated</span>
                  <span style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>June 12, 2026</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                  <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Binding</span>
                  <span style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>Immediate on Usage</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                  <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Compliance</span>
                  <span style={{ color: '#047857', fontWeight: 'bold', fontSize: '0.9rem' }}>Mandatory</span>
                </div>
              </div>
            </article>

            {/* Support Box */}
            <article className="table-card" style={{ padding: '2rem', borderRadius: '24px' }}>
              <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.2rem', color: 'var(--primary)' }}>Agreement Questions?</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                If you need clarification regarding portal rules, administrator authority, or code of conduct, get in touch with our helpdesk.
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
            <a href="/fullstack/privacy" style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Privacy Policy</a>
            <a href="/fullstack/faq" style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>FAQ</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
