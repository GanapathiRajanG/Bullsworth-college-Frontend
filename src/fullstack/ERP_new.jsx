import React, { useState } from 'react';
import './fullstack.css';
import Header from './Header';

const getApiUrl = () => {
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return 'http://localhost:5000';
  }
  return process.env.REACT_APP_API_URL || 'http://localhost:5000';
};
const API_URL = getApiUrl();

export default function ERP() {
  const [selectedRole, setSelectedRole] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState(null);
  const [activeAction, setActiveAction] = useState('announcements');

  const handleLogin = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    if (!email || !password) {
      setError('Please enter both email and password.');
      setLoading(false);
      return;
    }

    try {
      const endpoint = selectedRole === 'student' ? '/api/erp/student-login' : '/api/erp/teacher-login';
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.message || 'Login failed.');
        setLoading(false);
        return;
      }

      localStorage.setItem('erpToken', data.token);
      localStorage.setItem('erpProfile', JSON.stringify(data.profile));
      setProfile(data.profile);
      setError('');
    } catch (err) {
      setError('Unable to reach the server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setProfile(null);
    setEmail('');
    setPassword('');
    localStorage.removeItem('erpToken');
    localStorage.removeItem('erpProfile');
  };

  return (
    <div>
      <Header />
      <main className="container page-content">
        <section className="section-box">
          <h1>ERP Dashboard</h1>
          <p>Login as Student or Teacher to view your academic and campus portal information.</p>
        </section>

        {!profile ? (
          <section className="section-box auth-grid">
            <div className="role-selector">
              <button
                type="button"
                className={`btn ${selectedRole === 'student' ? 'btn--primary' : 'btn--secondary'}`}
                onClick={() => setSelectedRole('student')}
              >
                Student Login
              </button>
              <button
                type="button"
                className={`btn ${selectedRole === 'teacher' ? 'btn--primary' : 'btn--secondary'}`}
                onClick={() => setSelectedRole('teacher')}
              >
                Staff / Teacher Login
              </button>
            </div>

            <form onSubmit={handleLogin} className="form erp-form">
              <p className="form-note">
                {selectedRole === 'student'
                  ? 'Student account: student@bullsworth.edu / student123'
                  : 'Teacher account: teacher@bullsworth.edu / teacher123'}
              </p>
              <label>
                Email
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </label>
              <label>
                Password
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
              </label>
              {error && <p className="form-message form-message--error">{error}</p>}
              <button type="submit" disabled={loading} className="btn btn--primary">
                {loading ? 'Signing in...' : `Login as ${selectedRole === 'student' ? 'Student' : 'Teacher'}`}
              </button>
            </form>
          </section>
        ) : (
          <section className="section-box">
            <div className="dashboard-header">
              <div>
                <h2>Welcome, {profile.name}</h2>
                <p>{profile.status}</p>
              </div>
              <button type="button" className="btn btn--secondary" onClick={handleLogout}>Logout</button>
            </div>
            <div className="action-buttons">
              <button
                type="button"
                className={`btn ${activeAction === 'announcements' ? 'btn--primary' : 'btn--secondary'}`}
                onClick={() => setActiveAction('announcements')}
              >
                View Announcements
              </button>
              <button
                type="button"
                className={`btn ${activeAction === 'help' ? 'btn--primary' : 'btn--secondary'}`}
                onClick={() => setActiveAction('help')}
              >
                Open Help Center
              </button>
              <button
                type="button"
                className={`btn ${activeAction === 'calendar' ? 'btn--primary' : 'btn--secondary'}`}
                onClick={() => setActiveAction('calendar')}
              >
                Academic Calendar
              </button>
            </div>

            <article className="action-panel">
              {activeAction === 'announcements' && (
                <>
                  <h3>Campus Updates</h3>
                  <ul className="notice-list">
                    {selectedRole === 'student'
                      ? profile.upcomingExams?.map((exam) => (
                          <li key={exam.subject}>
                            <strong>{exam.subject}</strong> exam on {exam.date}
                          </li>
                        ))
                      : profile.notices?.map((notice) => <li key={notice}>{notice}</li>)}
                  </ul>
                </>
              )}

              {activeAction === 'help' && (
                <>
                  <h3>Help Center</h3>
                  <p>Connect with campus services and support resources for admissions, academics, and IT help.</p>
                  <ul className="notice-list">
                    <li>Academic office: academics@bullsworth.edu</li>
                    <li>Student support: support@bullsworth.edu</li>
                    <li>IT helpdesk: helpdesk@bullsworth.edu</li>
                  </ul>
                </>
              )}

              {activeAction === 'calendar' && (
                <>
                  <h3>Academic Calendar</h3>
                  {selectedRole === 'student' ? (
                    <ul className="notice-list">
                      {profile.upcomingExams?.map((exam) => (
                        <li key={exam.subject}>{exam.subject} exam on {exam.date}</li>
                      ))}
                    </ul>
                  ) : (
                    <ul className="notice-list">
                      {profile.timetable?.map((item) => (
                        <li key={item.day}>
                          <strong>{item.day}</strong>: {item.slot1}, {item.slot2}, {item.slot3}
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}
            </article>

            {selectedRole === 'student' ? (
              <>
                <div className="dashboard-grid">
                  <article className="metric-card">
                    <h3>Attendance</h3>
                    <p>{profile.attendance}%</p>
                  </article>
                  <article className="metric-card">
                    <h3>Fees Balance</h3>
                    <p>₹{profile.feesBalance.toLocaleString()}</p>
                  </article>
                  <article className="metric-card">
                    <h3>Programme</h3>
                    <p>{profile.program}</p>
                  </article>
                  <article className="metric-card">
                    <h3>Semester</h3>
                    <p>{profile.semester}</p>
                  </article>
                </div>

                <article className="table-card">
                  <h3>Marks Breakdown</h3>
                  <table>
                    <thead>
                      <tr>
                        <th>Subject</th>
                        <th>Score</th>
                      </tr>
                    </thead>
                    <tbody>
                      {profile.marks?.map((row) => (
                        <tr key={row.subject}>
                          <td>{row.subject}</td>
                          <td>{row.score}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </article>
                <article className="detail-panel">
                  <h3>Upcoming Exams</h3>
                  <ul className="notice-list">
                    {profile.upcomingExams?.map((exam) => (
                      <li key={exam.subject}>{exam.subject} — {exam.date}</li>
                    ))}
                  </ul>
                </article>
                <article className="detail-panel">
                  <h3>Advisor</h3>
                  <p>{profile.advisor}</p>
                  <p>Credits earned: {profile.credits}</p>
                  <div className="progress-row">
                    <span>Attendance target</span>
                    <strong>{profile.attendance}%</strong>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${profile.attendance}%` }} />
                  </div>
                </article>
              </>
            ) : (
              <>
                <div className="dashboard-grid">
                  <article className="metric-card">
                    <h3>Total Students</h3>
                    <p>{profile.classCount}</p>
                  </article>
                  <article className="metric-card">
                    <h3>Pending Requests</h3>
                    <p>{profile.pendingRequests}</p>
                  </article>
                  <article className="metric-card">
                    <h3>Current Semester</h3>
                    <p>Semester 5</p>
                  </article>
                  <article className="metric-card">
                    <h3>Office Hours</h3>
                    <p>Wednesday, Thursday</p>
                  </article>
                </div>

                <article className="table-card">
                  <h3>Weekly Timetable</h3>
                  <table>
                    <thead>
                      <tr>
                        <th>Day</th>
                        <th>Morning</th>
                        <th>Afternoon</th>
                        <th>Evening</th>
                      </tr>
                    </thead>
                    <tbody>
                      {profile.timetable?.map((item) => (
                        <tr key={item.day}>
                          <td>{item.day}</td>
                          <td>{item.slot1}</td>
                          <td>{item.slot2}</td>
                          <td>{item.slot3}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </article>

                <article className="table-card">
                  <h3>Assignment Completion</h3>
                  <table>
                    <thead>
                      <tr>
                        <th>Course</th>
                        <th>Assignment</th>
                        <th>Completion</th>
                      </tr>
                    </thead>
                    <tbody>
                      {profile.assignments?.map((assignment) => (
                        <tr key={`${assignment.course}-${assignment.assignment}`}>
                          <td>{assignment.course}</td>
                          <td>{assignment.assignment}</td>
                          <td>{assignment.completion}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </article>
                <article className="detail-panel">
                  <h3>Faculty Notices</h3>
                  <ul className="notice-list">
                    {profile.notices?.map((notice) => (
                      <li key={notice}>{notice}</li>
                    ))}
                  </ul>
                </article>
                <article className="detail-panel">
                  <h3>Teacher Snapshot</h3>
                  <p><strong>Next meeting:</strong> {profile.nextMeeting}</p>
                  <p><strong>Open student queries:</strong> {profile.studentQueries}</p>
                  <p><strong>Current course average:</strong> {profile.courseAverage}%</p>
                </article>
              </>
            )}
          </section>
        )}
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
