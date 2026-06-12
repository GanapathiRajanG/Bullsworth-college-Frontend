import React, { useState } from 'react';
import './fullstack.css';
import Header from './Header';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle 
} from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API form submission success
    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div>
      <Header />
      <main className="container page-content">
        {/* Hero Cover Section */}
        <section className="hero-card" style={{ textAlign: 'center', background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)', padding: '4rem 2rem' }}>
          <Mail size={56} color="var(--primary)" style={{ marginBottom: '1rem' }} />
          <h1 style={{ fontSize: '2.8rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '0.5rem' }}>Contact Us</h1>
          <p style={{ margin: '1rem auto 0', fontSize: '1.2rem', maxWidth: '800px', color: 'var(--muted)', lineHeight: '1.7' }}>
            Have questions or need assistance? Our administrative team is here to help. Reach out to us through the details below or submit a direct inquiry.
          </p>
        </section>

        {/* Info Grid & Form Column */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem', marginBottom: '3.5rem', alignItems: 'start' }}>
          {/* Left Column: Contact Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <article className="metric-card" style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', padding: '1.75rem', borderRadius: '20px' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', flexShrink: 0 }}>
                <Phone size={24} />
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: '0.85rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Call Us</h3>
                <p style={{ margin: '0.25rem 0 0', fontWeight: 'bold', fontSize: '1.1rem' }}>+91-7111026688</p>
              </div>
            </article>

            <article className="metric-card" style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', padding: '1.75rem', borderRadius: '20px' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', flexShrink: 0 }}>
                <Mail size={24} />
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: '0.85rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Email Us</h3>
                <p style={{ margin: '0.25rem 0 0', fontWeight: 'bold', fontSize: '1.1rem' }}>bullsworth.ac.in</p>
              </div>
            </article>

            <article className="metric-card" style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', padding: '1.75rem', borderRadius: '20px' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', flexShrink: 0 }}>
                <MapPin size={24} />
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: '0.85rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Campus Address</h3>
                <p style={{ margin: '0.25rem 0 0', fontWeight: 'bold', fontSize: '1.05rem', lineHeight: '1.4' }}>Palayamkottai, Tirunelveli, Tamil Nadu, India</p>
              </div>
            </article>

            <article className="metric-card" style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', padding: '1.75rem', borderRadius: '20px' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', flexShrink: 0 }}>
                <Clock size={24} />
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: '0.85rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Working Hours</h3>
                <p style={{ margin: '0.25rem 0 0', fontWeight: 'bold', fontSize: '1.05rem', lineHeight: '1.4' }}>Monday - Saturday: 8:40 AM - 4:30 PM</p>
              </div>
            </article>
          </div>

          {/* Right Column: Inquiry Form */}
          <article className="table-card" style={{ padding: '2.5rem', borderRadius: '24px' }}>
            <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.4rem', color: 'var(--primary)' }}>Send an Inquiry</h3>
            <p style={{ color: 'var(--muted)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>Fill in the form below and our administrative office will reply within 24 hours.</p>

            {submitted ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                <CheckCircle size={48} color="#10b981" style={{ marginBottom: '1rem' }} />
                <h4 style={{ fontSize: '1.3rem', margin: '0 0 0.5rem' }}>Inquiry Sent Successfully</h4>
                <p style={{ color: 'var(--muted)', fontSize: '0.95rem' }}>Thank you for reaching out! We have received your query and will contact you shortly.</p>
                <button onClick={() => setSubmitted(false)} className="btn btn--secondary" style={{ marginTop: '1.5rem', padding: '0.5rem 1.25rem' }}>Send Another Message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="form" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem' }}>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem', fontWeight: 600 }}>
                    Your Name
                    <input type="text" placeholder="John Doe" required style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', fontSize: '0.95rem' }} value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                  </label>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem', fontWeight: 600 }}>
                    Email Address
                    <input type="email" placeholder="john@example.com" required style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', fontSize: '0.95rem' }} value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                  </label>
                </div>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem', fontWeight: 600 }}>
                  Subject
                  <input type="text" placeholder="e.g. Admissions Query, Faculty openings" required style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', fontSize: '0.95rem' }} value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} />
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem', fontWeight: 600 }}>
                  Message
                  <textarea rows={5} placeholder="Write your query here..." required style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid var(--border)', fontSize: '0.95rem', fontFamily: 'inherit', resize: 'vertical' }} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} />
                </label>
                <button type="submit" className="btn btn--primary" style={{ width: '100%', padding: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '1rem', fontWeight: 'bold' }}>
                  <Send size={18} /> Send Message
                </button>
              </form>
            )}
          </article>
        </div>

        {/* Location showcase canvas */}
        <section className="section-box" style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ textAlign: 'center', fontSize: '1.8rem', fontWeight: 800, marginBottom: '1.5rem' }}>Our Location</h2>
          <article className="table-card" style={{ padding: '0.5rem', borderRadius: '24px', overflow: 'hidden' }}>
            <div style={{ height: '320px', width: '100%', background: 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <MapPin size={48} color="var(--primary)" style={{ marginBottom: '0.75rem', zIndex: 2 }} />
              <h3 style={{ margin: 0, fontSize: '1.3rem', zIndex: 2 }}>Palayamkottai, Tirunelveli</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginTop: '0.25rem', zIndex: 2 }}>Tamil Nadu 627002, India</p>
              <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundImage: 'radial-gradient(#cbd5e1 1.5px, transparent 1.5px)', backgroundSize: '24px 24px', opacity: 0.6 }} />
            </div>
          </article>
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
