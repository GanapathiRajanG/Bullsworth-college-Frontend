import React, { useState } from 'react';
import './fullstack.css';
import Header from './Header';
import { 
  HelpCircle, 
  Search, 
  MessageSquare, 
  Mail, 
  Phone, 
  ArrowRight, 
  ChevronDown, 
  ChevronUp,
  LifeBuoy
} from 'lucide-react';

const faqData = [
  {
    question: 'How do I reset my password?',
    answer: 'Go to the login page and select Forgot Password. Enter your account email and follow the instructions to reset your password securely.',
    category: 'ERP Portal'
  },
  {
    question: 'Can I view department details?',
    answer: 'Yes. Use the Departments link in the navigation to browse available departments and click any department card to open the detailed view.',
    category: 'General'
  },
  {
    question: 'How do I access the ERP dashboard?',
    answer: 'Open the ERP page from the nav bar, select your role, and sign in with the appropriate credentials. The dashboard will display your personalized portal details.',
    category: 'ERP Portal'
  },
  {
    question: 'Can I register as a new student or faculty member?',
    answer: 'Yes. Use the signup page to create a new account. Once your registration completes, you can log in and access the portal features.',
    category: 'Admissions'
  },
  {
    question: 'What if I need technical support?',
    answer: 'Contact the campus support team through the contact page or email the helpdesk. We are happy to assist with login, access, and general portal questions.',
    category: 'General'
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const categories = ['All', 'ERP Portal', 'Admissions', 'General'];

  const filteredFaqs = faqData.filter((item) => {
    const matchesSearch = 
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <Header />
      <main className="container page-content">
        {/* Hero Cover section */}
        <section className="hero-card" style={{ textAlign: 'center', background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)', padding: '4rem 2rem' }}>
          <HelpCircle size={56} color="var(--primary)" style={{ marginBottom: '1rem' }} />
          <h1 style={{ fontSize: '2.8rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '0.5rem' }}>Support & FAQs</h1>
          <p style={{ margin: '1rem auto 0', fontSize: '1.2rem', maxWidth: '800px', color: 'var(--muted)', lineHeight: '1.7' }}>
            Find quick answers to the most common questions about logging in, department access, ERP support, and account registration.
          </p>

          {/* Search bar inside Hero */}
          <div style={{ position: 'relative', maxWidth: '500px', margin: '2rem auto 0' }}>
            <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)', display: 'flex', alignItems: 'center' }}>
              <Search size={20} />
            </span>
            <input 
              type="text" 
              placeholder="Search your question here..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ 
                width: '100%', 
                padding: '0.95rem 1rem 0.95rem 2.75rem', 
                borderRadius: '999px', 
                border: '1px solid var(--border)', 
                background: '#ffffff',
                boxShadow: '0 8px 30px rgba(29, 78, 216, 0.05)',
                fontSize: '1rem'
              }} 
            />
          </div>
        </section>

        {/* Categories / Filter pills */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setOpenIndex(null); // Reset accordion state when changing category
              }}
              style={{
                padding: '0.6rem 1.25rem',
                borderRadius: '999px',
                border: activeCategory === cat ? 'none' : '1px solid var(--border)',
                background: activeCategory === cat ? 'var(--primary)' : '#ffffff',
                color: activeCategory === cat ? '#ffffff' : 'var(--secondary)',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                fontSize: '0.9rem'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dual Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem', marginBottom: '3.5rem', alignItems: 'start' }}>
          
          {/* Left Column: Sidebar support info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <article className="table-card" style={{ padding: '2.25rem', borderRadius: '24px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', right: '-15px', top: '-15px', width: '90px', height: '90px', borderRadius: '50%', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', opacity: 0.8 }}>
                <LifeBuoy size={40} />
              </div>
              
              <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.4rem', color: 'var(--primary)' }}>Still Need Help?</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                Can't find the answer you're looking for? Our administrative and technical support desk is here to guide you.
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

            {/* Quote Card */}
            <article className="metric-card" style={{ padding: '1.75rem', borderRadius: '20px', background: 'linear-gradient(135deg, #1e3a8a, #1d4ed8)', color: '#ffffff', border: 'none' }}>
              <MessageSquare size={36} style={{ opacity: 0.3, marginBottom: '0.75rem' }} />
              <p style={{ margin: 0, fontSize: '0.95rem', fontStyle: 'italic', lineHeight: '1.6', opacity: 0.9 }}>
                "The support team resolved my login issues within minutes. The offline bypass mode makes it extremely easy to review the site."
              </p>
              <span style={{ display: 'block', marginTop: '0.75rem', fontSize: '0.85rem', fontWeight: 'bold', opacity: 0.8 }}>
                — CSE Faculty Member
              </span>
            </article>
          </div>

          {/* Right Column: Accordion Lists */}
          <div>
            <div className="faq-list">
              {filteredFaqs.length > 0 ? (
                filteredFaqs.map((item, index) => (
                  <div key={item.question} className={`faq-item ${openIndex === index ? 'open' : ''}`}>
                    <button type="button" className="faq-question" onClick={() => toggleItem(index)}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textAlign: 'left' }}>
                        <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)', flexShrink: 0 }}></span>
                        {item.question}
                      </span>
                      <span className="faq-toggle" style={{ background: openIndex === index ? 'var(--primary)' : '#eff6ff', color: openIndex === index ? '#ffffff' : 'var(--primary)', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        {openIndex === index ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </span>
                    </button>
                    <div className="faq-answer">
                      <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: '1.7', textAlign: 'left' }}>{item.answer}</p>
                      <span className="department-tag" style={{ marginTop: '1rem', background: '#eff6ff', color: 'var(--primary)', fontSize: '0.75rem', padding: '0.25rem 0.6rem' }}>
                        {item.category}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div style={{ textAlign: 'center', padding: '3rem 1rem', background: '#ffffff', borderRadius: '24px', border: '1px solid var(--border)' }}>
                  <HelpCircle size={48} color="var(--muted)" style={{ marginBottom: '1rem', opacity: 0.5 }} />
                  <h4 style={{ fontSize: '1.2rem', margin: '0 0 0.5rem' }}>No Results Found</h4>
                  <p style={{ color: 'var(--muted)', fontSize: '0.9rem', margin: 0 }}>We couldn't find any questions matching "{searchQuery}". Try using different keywords or categories.</p>
                </div>
              )}
            </div>
          </div>

        </div>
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
