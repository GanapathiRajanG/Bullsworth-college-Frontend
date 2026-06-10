import React, { useState } from 'react';
import './fullstack.css';
import Header from './Header';

const faqData = [
  {
    question: 'How do I reset my password?',
    answer:
      'Go to the login page and select Forgot Password. Enter your account email and follow the instructions to reset your password securely.',
  },
  {
    question: 'Can I view department details?',
    answer:
      'Yes. Use the Departments link in the navigation to browse available departments and click any department card to open the detailed view.',
  },
  {
    question: 'How do I access the ERP dashboard?',
    answer:
      'Open the ERP page from the nav bar, select your role, and sign in with the appropriate credentials. The dashboard will display your personalized portal details.',
  },
  {
    question: 'Can I register as a new student or faculty member?',
    answer:
      'Yes. Use the signup page to create a new account. Once your registration completes, you can log in and access the portal features.',
  },
  {
    question: 'What if I need technical support?',
    answer:
      'Contact the campus support team through the contact page or email the helpdesk. We are happy to assist with login, access, and general portal questions.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div>
      <Header />
      <main className="container page-content">
        <section className="section-box">
          <div className="section-headline">
            <div>
              <p className="eyebrow">FAQ</p>
              <h1>Frequently Asked Questions</h1>
            </div>
          </div>
          <p className="section-copy">Find quick answers to the most common questions about logging in, department access, ERP support, and account registration.</p>
          <div className="faq-list">
            {faqData.map((item, index) => (
              <div key={item.question} className={`faq-item ${openIndex === index ? 'open' : ''}`}>
                <button type="button" className="faq-question" onClick={() => toggleItem(index)}>
                  <span>{item.question}</span>
                  <span className="faq-toggle">{openIndex === index ? '–' : '+'}</span>
                </button>
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              </div>
            ))}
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
