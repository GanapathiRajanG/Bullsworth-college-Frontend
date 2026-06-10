import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './fullstack.css';
import Header from './Header';
import { departments } from './departmentsData';
import { Search, GraduationCap, Users, Award, BookOpen, ChevronRight } from 'lucide-react';

export default function Departments() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDepts = departments.filter((dept) =>
    dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dept.summary.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Header />
      <main className="container page-content">
        {/* Hero Banner */}
        <section className="section-box department-hero-card" style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)', color: '#fff', border: 'none' }}>
          <div className="section-headline">
            <p className="eyebrow" style={{ color: '#93c5fd' }}>Academic Programs</p>
            <h1 style={{ color: '#fff', fontSize: '2.5rem', fontWeight: 800 }}>Explore Our Engineering & Technology Departments</h1>
          </div>
          <p className="section-copy" style={{ color: '#e2e8f0', maxWidth: '800px' }}>
            BULLSWORTH departments offer industry-aligned curriculums, state-of-the-art lab research tools, and comprehensive placement preparation models.
          </p>

          <div className="department-count-banner" style={{ marginTop: '2.5rem' }}>
            <div style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}>
              <strong style={{ color: '#fff' }}>{departments.length}</strong>
              <span style={{ color: '#bfdbfe' }}>Specialized Departments</span>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}>
              <strong style={{ color: '#fff' }}>15+</strong>
              <span style={{ color: '#bfdbfe' }}>Collaborative Laboratories</span>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}>
              <strong style={{ color: '#fff' }}>100%</strong>
              <span style={{ color: '#bfdbfe' }}>Outcome-Based Curriculums</span>
            </div>
          </div>
        </section>

        {/* Search Bar Filter */}
        <section className="section-box" style={{ marginTop: '2rem', padding: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', background: '#f8fafc', border: '1px solid var(--border)', borderRadius: '14px', padding: '0.5rem 1rem' }}>
            <Search size={20} color="var(--muted)" style={{ marginRight: '0.75rem' }} />
            <input
              type="text"
              placeholder="Search by department name, core curriculum, or keyword (e.g., AI, Cloud, VLSI)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', padding: '0.5rem 0', boxShadow: 'none' }}
            />
          </div>
        </section>

        {/* Department Cards Grid */}
        <section className="section-box" style={{ background: 'transparent', border: 'none', padding: 0, boxShadow: 'none' }}>
          <div className="card-grid">
            {filteredDepts.length > 0 ? (
              filteredDepts.map((dept) => (
                <article key={dept.id} className="card card--hover department-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '2rem', minHeight: '320px' }}>
                  <div className="department-card-content">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                      <GraduationCap size={28} color="var(--primary)" />
                      <span className="department-tag" style={{ margin: 0, background: '#eff6ff', color: 'var(--primary)', fontWeight: 'bold' }}>UG / PG Programs</span>
                    </div>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', margin: '0.5rem 0 0.75rem' }}>{dept.name}</h2>
                    <p style={{ fontSize: '0.95rem', color: 'var(--muted)', lineHeight: 1.6 }}>{dept.summary}</p>
                    
                    {/* Stats summary inside card */}
                    <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1.5rem', fontSize: '0.85rem', color: 'var(--muted)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Award size={16} />
                        <span><strong>{dept.placed}</strong> Placed</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Users size={16} />
                        <span><strong>{dept.faculty.length}</strong> Faculty Members</span>
                      </div>
                    </div>
                  </div>
                  
                  <Link to={`/fullstack/departments/${dept.id}`} className="btn btn--secondary detail-button" style={{ display: 'flex', width: '100%', justifyContent: 'center', gap: '0.5rem', marginTop: '1.5rem' }}>
                    View Syllabus & Labs <ChevronRight size={18} />
                  </Link>
                </article>
              ))
            ) : (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: 'var(--muted)' }}>
                No departments found matching "{searchTerm}".
              </div>
            )}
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
