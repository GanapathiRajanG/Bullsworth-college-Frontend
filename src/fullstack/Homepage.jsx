import React, { useState, useEffect, useRef } from 'react';
import './fullstack.css';
import Header from './Header';
import { 
  Award, 
  Briefcase, 
  GraduationCap, 
  Building, 
  TrendingUp, 
  Compass, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  Users, 
  BookOpen, 
  CheckCircle,
  FileText
} from 'lucide-react';

export default function Homepage() {
  const [selectedProgram, setSelectedProgram] = useState('UG');
  const [slideIndex, setSlideIndex] = useState(0);
  const slideRef = useRef(null);

  const slides = [
    {
      title: "Building Industry-Ready Engineers",
      description: "Collaborative learning environments powered by global tech giants to groom the next generation of innovators.",
      tag: "Admissions Open 2026-27",
      image: "/fullstack/campus-1.png"
    },
    {
      title: "15+ Centres of Excellence",
      description: "State-of-the-art labs powered by Virtusa, Salesforce, Texas Instruments, and Mitsubishi Electric.",
      tag: "Research & Innovation",
      image: "/fullstack/campus-2.png"
    },
    {
      title: "Unmatched Placement Records",
      description: "Our graduates consistently secure high-paying careers in top-tier global corporations.",
      tag: "42 LPA Highest Package",
      image: "/fullstack/campus-3.png"
    }
  ];

  useEffect(() => {
    const id = setInterval(() => {
      setSlideIndex((s) => (s + 1) % slides.length);
    }, 5000);
    return () => clearInterval(id);
  }, [slides.length]);

  const placements = [
    { name: 'Microsoft', logoUrl: 'https://icons.duckduckgo.com/ip3/microsoft.com.ico', package: '42 LPA' },
    { name: 'ServiceNow', logoUrl: 'https://icons.duckduckgo.com/ip3/servicenow.com.ico', package: '21 LPA' },
    { name: 'Autodesk', logoUrl: 'https://icons.duckduckgo.com/ip3/autodesk.com.ico', package: '18 LPA' },
    { name: 'Juspay', logoUrl: 'https://icons.duckduckgo.com/ip3/juspay.in.ico', package: '15 LPA' },
    { name: 'Silicon Labs', logoUrl: 'https://icons.duckduckgo.com/ip3/silabs.com.ico', package: '14 LPA' },
    { name: 'Cadence', logoUrl: 'https://icons.duckduckgo.com/ip3/cadence.com.ico', package: '12 LPA' },
  ];

  const coes = [
    { title: 'Salesforce MuleSoft CoE', focus: 'Enterprise Integration & APIs', partner: 'Salesforce' },
    { title: 'Virtusa Full Stack CoE', focus: 'Modern Web & Software Systems', partner: 'Virtusa' },
    { title: 'Texas Instruments IoT CoE', focus: 'Embedded Systems & Smart Devices', partner: 'TI' },
    { title: 'AWS Cloud Computing CoE', focus: 'Cloud Architecture & DevOps', partner: 'Amazon' },
    { title: 'Mitsubishi Automation CoE', focus: 'Industrial Robotics & Controls', partner: 'Mitsubishi' },
    { title: 'Oracle Java Development CoE', focus: 'Backend Systems & Middleware', partner: 'Oracle' }
  ];

  const programSections = {
    UG: {
      title: 'Undergraduate Programmes',
      groups: [
        {
          title: 'Engineering',
          courses: [
            'B.Tech Computer Science and Engineering',
            'B.Tech AI & Machine Learning',
            'B.Tech Computer & Communication Engineering',
            'B.Tech Electronics and Communication Engineering',
            'B.Tech Electrical and Electronics Engineering',
            'B.Tech Mechanical Engineering',
          ],
        },
        {
          title: 'Technology',
          courses: [
            'B.Tech Artificial Intelligence and Data Science',
            'B.Tech Information Technology',
            'B.Tech Computer Science and Business Systems',
            'B.Tech Cyber Security',
          ],
        },
      ],
    },
    PG: {
      title: 'Postgraduate Programmes',
      groups: [
        {
          title: 'Master of Engineering',
          courses: [
            'M.E. Computer Science and Engineering',
            'M.E. Engineering Design',
            'M.E. VLSI Design',
          ],
        },
      ],
    },
    Doctorate: {
      title: 'Doctorate Programmes',
      groups: [
        {
          title: 'Doctoral Research',
          courses: [
            'Ph.D. Computer Science and Engineering',
            'Ph.D. Electronics and Communication Engineering',
          ],
        },
      ],
    },
  };

  const testimonials = [
    {
      quote: "BULLSWORTH provided me the exposure needed to bag a 21 LPA package at ServiceNow. The Centre of Excellence labs are unmatched.",
      author: "Abhishek Rajan",
      role: "Software Engineer, ServiceNow",
      batch: "CSE Class of 2025"
    },
    {
      quote: "The hands-on training in IoT at the Texas Instruments CoE helped our team win first place in the national Smart India Hackathon.",
      author: "Sneha Ramakrishnan",
      role: "Embedded Systems Engineer, Qualcomm",
      batch: "ECE Class of 2024"
    }
  ];

  const currentProgram = programSections[selectedProgram];

  return (
    <div className="homepage-wrapper">
      {/* Top Banner Alert Ticker */}
      <div className="top-banner-ticker">
        <div className="ticker-content">
          <span>🔥 Admissions open for B.Tech CSE, AI&ML, Cyber Security, and PG programs (2026-2027). Apply online now!</span>
          <span style={{ margin: '0 40px' }}>|</span>
          <span>🏆 Accreditations: NAAC 'A+' Grade | NBA Accredited Departments | Rank 6 in Coimbatore TNEA 2025</span>
        </div>
      </div>

      <Header />

      {/* Advanced Hero Carousel */}
      <section className="hero-slider-section">
        <div className="hero-slide-container" style={{ backgroundImage: `linear-gradient(to right, rgba(15, 23, 42, 0.95), rgba(15, 23, 42, 0.4)), url(${slides[slideIndex].image})` }}>
          <div className="container hero-slide-content">
            <span className="hero-slide-badge">{slides[slideIndex].tag}</span>
            <h1>{slides[slideIndex].title}</h1>
            <p>{slides[slideIndex].description}</p>
            <div className="hero-actions">
              <a href="/fullstack/admission" className="btn btn--primary hero-btn-gradient">Apply for Admission <ArrowRight size={18} style={{ marginLeft: 8 }} /></a>
              <a href="/fullstack/departments" className="btn btn--secondary hero-btn-border">Explore Departments</a>
            </div>
          </div>
        </div>
        
        {/* Carousel controls */}
        <div className="hero-carousel-dots">
          {slides.map((_, i) => (
            <button 
              key={i} 
              className={`hero-dot ${i === slideIndex ? 'active' : ''}`} 
              onClick={() => setSlideIndex(i)} 
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      <main className="container main-content">
        
        {/* Accreditations Section */}
        <section className="section-box accreditation-bar" style={{ padding: '1.5rem', marginTop: '-40px', position: 'relative', zIndex: 10 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-around', alignItems: 'center', gap: '1.5rem', textAlign: 'center' }}>
            <div>
              <Award size={32} color="var(--primary)" style={{ marginBottom: 4 }} />
              <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>NAAC A+ Grade</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>Highest Level Institutional Grading</div>
            </div>
            <div style={{ width: 1, height: 40, background: 'var(--border)', className: 'hide-mobile' }} />
            <div>
              <CheckCircle size={32} color="var(--primary)" style={{ marginBottom: 4 }} />
              <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>NBA Accredited</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>Core Departments Approved</div>
            </div>
            <div style={{ width: 1, height: 40, background: 'var(--border)', className: 'hide-mobile' }} />
            <div>
              <TrendingUp size={32} color="var(--primary)" style={{ marginBottom: 4 }} />
              <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>Rank 6 in Coimbatore</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>TNEA Admissions Rankings</div>
            </div>
          </div>
        </section>

        {/* Institution Highlights (Key Stats) */}
        <section className="section-box" style={{ marginTop: '3rem' }}>
          <div className="section-headline" style={{ textAlign: 'center', display: 'block' }}>
            <p className="eyebrow" style={{ textAlign: 'center' }}>BULLSWORTH AT A GLANCE</p>
            <h2 style={{ textAlign: 'center', marginTop: '0.5rem' }}>Where Academic Brilliance Meets Industry Excellence</h2>
          </div>
          
          <div className="stats-metric-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
            <div className="stat-metric-card">
              <h3>98.5%</h3>
              <p>Overall Placement Rate</p>
            </div>
            <div className="stat-metric-card">
              <h3>42 LPA</h3>
              <p>Highest Salary Package</p>
            </div>
            <div className="stat-metric-card">
              <h3>15+</h3>
              <p>Centres of Excellence</p>
            </div>
            <div className="stat-metric-card">
              <h3>300+</h3>
              <p>Global Recruiter Partners</p>
            </div>
          </div>
        </section>

        {/* Centres of Excellence */}
        <section className="section-box feature-section" style={{ marginTop: '3rem' }}>
          <div className="section-headline">
            <div>
              <p className="eyebrow">Centres of Excellence (CoE)</p>
              <h2>State-of-the-Art Industry Collaborative Laboratories</h2>
              <p className="section-copy">We partner directly with leading technology and software firms to deliver intensive training on real-world projects within the campus curriculum.</p>
            </div>
          </div>

          <div className="feature-grid" style={{ marginTop: '2rem' }}>
            {coes.map((coe) => (
              <article key={coe.title} className="feature-card card--hover" style={{ borderLeft: '4px solid var(--primary)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Building size={24} color="var(--primary)" />
                  <span className="department-tag" style={{ margin: 0, padding: '0.2rem 0.5rem', fontSize: '0.75rem' }}>{coe.partner}</span>
                </div>
                <h3 style={{ marginTop: '1rem', fontSize: '1.15rem' }}>{coe.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--muted)', marginTop: '0.5rem' }}>{coe.focus}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Dynamic Placements Section */}
        <section className="section-box placements-section" style={{ marginTop: '3rem' }}>
          <div className="section-headline">
            <div>
              <p className="eyebrow">Placement Records</p>
              <h2>Top Corporate Placement Offers</h2>
            </div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
            {placements.map((company) => (
              <div key={company.name} className="placement-spotlight-card" style={{ padding: '1.5rem', textAlign: 'center', border: '1px solid var(--border)', borderRadius: '20px', background: '#fff' }}>
                <img src={company.logoUrl} alt={`${company.name} logo`} style={{ width: '40px', height: '40px', margin: '0 auto', borderRadius: '8px' }} />
                <h4 style={{ margin: '0.75rem 0 0.25rem', fontSize: '1.05rem' }}>{company.name}</h4>
                <div style={{ fontWeight: 'bold', color: 'var(--primary)', fontSize: '0.95rem' }}>Up to {company.package}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Academics Section */}
        <section className="section-box academics-section" style={{ marginTop: '3rem' }}>
          <div className="academics-grid">
            <div>
              <p className="eyebrow">Academics @ BULLSWORTH</p>
              <h2>Industry-Ready Curriculums Built for the Future</h2>
              <p>We blend deep theoretical foundations with laboratory design practices to make sure students adapt easily to corporate settings.</p>
              
              <div className="program-tabs" style={{ display: 'flex', gap: '0.5rem', margin: '1.5rem 0' }}>
                {Object.keys(programSections).map((key) => (
                  <button
                    key={key}
                    type="button"
                    className={`tab btn ${selectedProgram === key ? 'btn--primary' : 'btn--secondary'}`}
                    style={{ padding: '0.6rem 1.2rem', minHeight: 'auto', borderRadius: '12px' }}
                    onClick={() => setSelectedProgram(key)}
                  >
                    {programSections[key].title}
                  </button>
                ))}
              </div>

              <div className="program-list-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '1.5rem' }}>
                {currentProgram.groups.map((group) => (
                  <div key={group.title}>
                    <h4 style={{ margin: '0 0 0.5rem', color: 'var(--primary)' }}>{group.title}</h4>
                    <ul style={{ paddingLeft: '1.25rem', margin: 0, color: 'var(--muted)', fontSize: '0.95rem' }}>
                      {group.courses.map((course) => (
                        <li key={course} style={{ marginBottom: '0.4rem' }}>{course}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="academics-right-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="stats-card" style={{ background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))', color: '#fff', padding: '2rem', borderRadius: '24px' }}>
                <h3 style={{ margin: 0, fontSize: '1.8rem' }}>6th Rank</h3>
                <p style={{ margin: '0.5rem 0 0', opacity: 0.9 }}>TNEA 2025 Admissions Rank</p>
              </div>
              <div className="stats-card stats-card--light" style={{ border: '1px solid var(--border)', padding: '2rem', borderRadius: '24px', background: '#fff' }}>
                <h3 style={{ margin: 0, fontSize: '1.8rem', color: 'var(--primary)' }}>50+</h3>
                <p style={{ margin: '0.5rem 0 0', color: 'var(--muted)' }}>Global University Partnerships</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="section-box" style={{ marginTop: '3rem' }}>
          <div className="section-headline" style={{ textAlign: 'center', display: 'block' }}>
            <p className="eyebrow" style={{ textAlign: 'center' }}>Alumni Speak</p>
            <h2 style={{ textAlign: 'center', marginTop: '0.5rem' }}>Success Stories from Our Graduates</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
            {testimonials.map((t, idx) => (
              <div key={idx} className="testimonial-card-premium" style={{ padding: '2rem', background: '#fff', border: '1px solid var(--border)', borderRadius: '24px', boxShadow: 'var(--shadow)' }}>
                <p style={{ fontStyle: 'italic', color: 'var(--muted)', fontSize: '1rem', lineHeight: '1.7' }}>"{t.quote}"</p>
                <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: 44, height: 44, background: 'var(--primary)', borderRadius: '50%', color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 'bold' }}>
                    {t.author[0]}
                  </div>
                  <div>
                    <h4 style={{ margin: 0 }}>{t.author}</h4>
                    <span style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 'bold' }}>{t.role}</span>
                    <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>{t.batch}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Info and Location */}
        <section className="section-box" style={{ marginTop: '3rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          <div>
            <h2>Reach Out To Us</h2>
            <p style={{ color: 'var(--muted)', marginBottom: '1.5rem' }}>We welcome your queries, suggestions, and feedback. Feel free to contact our administrative offices.</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Mail color="var(--primary)" size={20} />
                <div>
                  <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>Email Support</div>
                  <div style={{ color: 'var(--muted)', fontSize: '0.95rem' }}>admissions@bullsworth.edu</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Phone color="var(--primary)" size={20} />
                <div>
                  <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>Admissions Hotline</div>
                  <div style={{ color: 'var(--muted)', fontSize: '0.95rem' }}>+91-7111026688</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <MapPin color="var(--primary)" size={20} />
                <div>
                  <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>Campus Address</div>
                  <div style={{ color: 'var(--muted)', fontSize: '0.95rem' }}>Palayamkottai, Tirunelveli, Tamil Nadu, India</div>
                </div>
              </div>
            </div>
          </div>

          <div style={{ borderRadius: '24px', overflow: 'hidden', minHeight: '250px', background: '#e2e8f0', border: '1px solid var(--border)' }}>
            {/* Embedded maps or mock placeholder map visual */}
            <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: '#eff6ff', color: 'var(--primary)', padding: '2rem', textAlign: 'center' }}>
              <MapPin size={48} style={{ marginBottom: 12 }} />
              <h3>BULLSWORTH Engineering Campus</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>Palayamkottai bypass highway corridor, Tamil Nadu</p>
            </div>
          </div>
        </section>

      </main>

      {/* Advanced Footer */}
      <footer className="site-footer" style={{ background: '#0f172a', color: '#94a3b8', borderTop: 'none', padding: '4rem 0 2rem' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2.5rem' }}>
          <div>
            <h3 style={{ color: '#fff', marginBottom: '1.25rem' }}>BULLSWORTH</h3>
            <p style={{ fontSize: '0.9rem', lineHeight: '1.7' }}>A premium engineering institution established to produce technically sound, socially responsible, and industry-ready professionals.</p>
          </div>
          <div>
            <h4 style={{ color: '#fff', marginBottom: '1.25rem' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
              <li><a href="/fullstack/admission" style={{ color: '#94a3b8' }}>Apply for Admission</a></li>
              <li><a href="/fullstack/departments" style={{ color: '#94a3b8' }}>Departments & Courses</a></li>
              <li><a href="/fullstack/erp" style={{ color: '#94a3b8' }}>Campus ERP Login</a></li>
              <li><a href="/fullstack/faq" style={{ color: '#94a3b8' }}>Frequently Asked Questions</a></li>
            </ul>
          </div>
          <div>
            <h4 style={{ color: '#fff', marginBottom: '1.25rem' }}>Centres of Excellence</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
              <li>Salesforce MuleSoft Lab</li>
              <li>Virtusa Full Stack Studio</li>
              <li>Texas Instruments Embedded IoT</li>
              <li>Mitsubishi Electric Automation</li>
            </ul>
          </div>
        </div>
        <div className="container" style={{ borderTop: '1px solid #334155', marginTop: '3rem', paddingTop: '1.5rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', fontSize: '0.85rem' }}>
          <p style={{ color: '#64748b' }}>© 2026 BULLSWORTH College of Engineering. All rights reserved.</p>
          <nav style={{ display: 'flex', gap: '1rem' }}>
            <a href="/fullstack/privacy" style={{ color: '#64748b' }}>Privacy Policy</a>
            <a href="/fullstack/terms" style={{ color: '#64748b' }}>Terms & Conditions</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
