import React from 'react';
import { Link, useParams } from 'react-router-dom';
import './fullstack.css';
import Header from './Header';
import { departments } from './departmentsData';
import { ArrowLeft, Award, BookOpen, Users, CheckCircle, GraduationCap } from 'lucide-react';

export default function DepartmentDetails() {
  const { deptId } = useParams();
  const department = departments.find((dept) => dept.id === deptId);

  if (!department) {
    return (
      <div>
        <Header />
        <main className="container page-content">
          <section className="section-box department-hero-card" style={{ textAlign: 'center' }}>
            <div className="section-headline">
              <p className="eyebrow">Department not found</p>
              <h1>We couldn't locate that department</h1>
            </div>
            <p className="section-copy">Please return to the department list and choose another department to explore.</p>
            <Link to="/fullstack/departments" className="btn btn--primary"><ArrowLeft size={18} style={{ marginRight: 8 }} /> Back to Departments</Link>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div>
      <Header />
      <main className="container page-content department-page">
        {/* Back Link */}
        <div style={{ marginBottom: '1.5rem' }}>
          <Link to="/fullstack/departments" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontWeight: 'bold' }}>
            <ArrowLeft size={18} /> Back to Department List
          </Link>
        </div>

        {/* Hero Section */}
        <section className="section-box department-overview department-hero-card" style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)', color: '#fff', border: 'none', padding: '3rem 2rem' }}>
          <div className="section-headline">
            <p className="eyebrow" style={{ color: '#93c5fd' }}>Academic Specialization</p>
            <h1 style={{ color: '#fff', fontSize: '2.5rem', fontWeight: 800 }}>{department.name}</h1>
          </div>
          <p className="section-copy" style={{ color: '#e2e8f0', fontSize: '1.1rem', lineHeight: '1.7', maxWidth: '850px' }}>{department.detail}</p>
          
          <div className="department-hero" style={{ marginTop: '2.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            <div>
              <div className="department-meta-grid" style={{ display: 'flex', gap: '1.5rem' }}>
                <div className="stat-card" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', padding: '1.5rem', borderRadius: '18px', textAlign: 'center', flex: 1 }}>
                  <Award size={32} style={{ margin: '0 auto 0.5rem' }} />
                  <h3 style={{ margin: 0, fontSize: '0.9rem', color: '#bfdbfe' }}>Placed Grads</h3>
                  <p style={{ margin: '0.25rem 0 0', fontSize: '1.8rem', fontWeight: 800, color: '#fff' }}>{department.placed}</p>
                </div>
                <div className="stat-card" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', padding: '1.5rem', borderRadius: '18px', textAlign: 'center', flex: 1 }}>
                  <Users size={32} style={{ margin: '0 auto 0.5rem' }} />
                  <h3 style={{ margin: 0, fontSize: '0.9rem', color: '#bfdbfe' }}>Faculty Members</h3>
                  <p style={{ margin: '0.25rem 0 0', fontSize: '1.8rem', fontWeight: 800, color: '#fff' }}>{department.faculty.length}</p>
                </div>
              </div>
            </div>
            
            <div className="department-summary" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', padding: '2rem', borderRadius: '24px' }}>
              <h3 style={{ margin: '0 0 1rem', fontSize: '1.2rem', color: '#bfdbfe', fontWeight: 'bold' }}>Department Core Themes</h3>
              <ul className="highlight-list" style={{ paddingLeft: '1.25rem', color: '#e2e8f0' }}>
                {department.highlights.map((highlight) => (
                  <li key={highlight} style={{ marginBottom: '0.5rem' }}>{highlight}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Why choose this department section */}
        <section className="section-box department-highlights-section" style={{ marginTop: '2.5rem' }}>
          <div className="section-headline">
            <p className="eyebrow">Key Strengths</p>
            <h2>Academic Infrastructure & Facilities</h2>
          </div>
          <div className="highlight-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
            {department.highlights.map((highlight) => (
              <div key={highlight} className="highlight-card" style={{ display: 'flex', alignItems: 'start', gap: '1rem', padding: '1.75rem', borderRadius: '20px', border: '1px solid var(--border)', background: '#fff' }}>
                <CheckCircle size={24} color="var(--primary)" style={{ flexShrink: 0 }} />
                <div>
                  <h4 style={{ margin: '0 0 0.25rem', fontSize: '1.1rem' }}>{highlight}</h4>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--muted)' }}>Equipped with top-tier hardware infrastructure and industry certifications.</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Faculty Grid section */}
        <section className="section-box" style={{ marginTop: '2.5rem' }}>
          <div className="section-headline">
            <p className="eyebrow">Academic Experts</p>
            <h2>Meet the Department Faculty Members</h2>
          </div>
          <div className="faculty-list-large" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', marginTop: '1.5rem', listStyle: 'none', padding: 0 }}>
            {department.faculty.map((name, idx) => (
              <div key={name} style={{ border: '1px solid var(--border)', padding: '1.5rem', borderRadius: '20px', background: '#fff', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: 44, height: 44, background: 'var(--primary)', borderRadius: '50%', color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 'bold' }}>
                  {name.replace('Dr. ', '').replace('Prof. ', '')[0]}
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: '1.05rem' }}>{name}</h4>
                  <div style={{ fontSize: '0.85rem', color: 'var(--muted)', marginTop: '0.15rem' }}>Assistant Professor</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 'bold', marginTop: '0.25rem' }}>{department.name.split(' (')[0]}</div>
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
            <a href="/fullstack/faq">FAQ</a>
            <a href="/fullstack/terms">Terms & Conditions</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
