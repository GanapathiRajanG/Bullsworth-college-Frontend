import React, { useState, useEffect } from 'react';
import './fullstack.css';
import Header from './Header';
import { Bell, Award } from 'lucide-react';

const getApiUrl = () => {
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return 'http://localhost:5000';
  }
  return process.env.REACT_APP_API_URL || 'http://localhost:5000';
};
const API_URL = getApiUrl();

export default function StudentDashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('bullsworthToken');
    if (!token) {
      window.location.href = '/fullstack/login';
      return;
    }

    if (token.startsWith('mock-student-token-') || token.startsWith('mock-local-token-')) {
      try {
        const storedUserObj = JSON.parse(localStorage.getItem('bullsworthUser') || '{}');
        const storedS = localStorage.getItem('bullsworth_students');
        const studentsList = storedS ? JSON.parse(storedS) : [];
        const currentStudent = studentsList.find(s => `mock-student-token-${s.id}` === token) || storedUserObj;
        
        if (!currentStudent || !currentStudent.id) {
          localStorage.removeItem('bullsworthToken');
          localStorage.removeItem('bullsworthUser');
          window.location.href = '/fullstack/login';
          return;
        }
        if (currentStudent.status === 'Banned') {
          localStorage.removeItem('bullsworthToken');
          localStorage.removeItem('bullsworthUser');
          window.location.href = '/fullstack/login?message=banned';
          return;
        }

        const nameParts = (currentStudent.name || `${currentStudent.firstname || ''} ${currentStudent.lastname || ''}`).trim().split(' ');
        const firstname = nameParts[0] || 'Student';
        const lastname = nameParts.slice(1).join(' ') || '';

        const totalCount = 40;
        const presentCount = Math.round(((currentStudent.attendance || 85) / 100) * totalCount);
        const mockAttendanceList = [];
        for (let i = 0; i < totalCount; i++) {
          mockAttendanceList.push({
            status: i < presentCount ? 'Present' : 'Absent',
            date: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
          });
        }

        setData({
          user: { firstname, lastname, email: currentStudent.email || `${(currentStudent.id || '').toLowerCase()}@bullsworth.edu` },
          student: {
            program: currentStudent.program || 'B.Tech Computer Science & Engineering',
            semester: currentStudent.semester || 2
          },
          attendance: mockAttendanceList,
          marks: (currentStudent.marks || []).map(m => {
            const score = m.score || m.totalMarks || 80;
            return {
              subject: m.subject,
              totalMarks: score,
              grade: m.grade || (score >= 90 ? 'O' : score >= 80 ? 'A+' : score >= 70 ? 'A' : score >= 60 ? 'B' : 'Pass')
            };
          }),
          fees: {
            pendingBalance: currentStudent.fees || 0
          },
          notices: [
            { title: 'End Semester Exams', content: 'The end semester exams will commence from June 15th. Please collect your hall tickets.' },
            { title: 'Fees Submission Deadline', content: 'Last date for submission of outstanding semester fees is June 12th to avoid late fine.' },
            { title: 'Hackathon Registration', content: 'Registration for the annual college hackathon is now open. Register before June 10th.' }
          ]
        });
      } catch (err) {
        console.error('Error loading mock student', err);
        setError('Failed to load mock student profile.');
      }
      return;
    }

    fetch(`${API_URL}/api/erp/student-profile`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (res.status === 401 || res.status === 403) {
          localStorage.removeItem('bullsworthToken');
          localStorage.removeItem('bullsworthUser');
          window.location.href = '/fullstack/login';
          return null;
        }
        if (!res.ok) {
          return res.json().then((err) => {
            throw new Error(err.error || err.message || 'Failed to load student profile.');
          });
        }
        return res.json();
      })
      .then((json) => { if (json) setData(json); })
      .catch((err) => setError(err.message || 'Failed to load dashboard. Please try again.'));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('bullsworthToken');
    localStorage.removeItem('bullsworthUser');
    window.location.href = '/';
  };

  if (error) return <div style={{ textAlign: 'center', marginTop: '5rem', color: 'red' }}>{error}</div>;
  if (!data) return <div style={{ textAlign: 'center', marginTop: '5rem' }}>Loading Dashboard...</div>;

  const { user, student, attendance, marks, fees, notices } = data;

  const totalClasses = attendance.length;
  const presentClasses = attendance.filter((a) => a.status === 'Present').length;
  const attendancePct = totalClasses > 0 ? Math.round((presentClasses / totalClasses) * 100) : 0;

  return (
    <div>
      <Header />
      <main className="container page-content">
        <section className="section-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1>Welcome, {user.firstname} {user.lastname}</h1>
              <p style={{ color: 'var(--muted)', marginTop: '0.25rem' }}>
                Program: {student.program} | Semester: {student.semester}
              </p>
            </div>
            <button type="button" onClick={handleLogout} className="btn btn--secondary" style={{ padding: '0.4rem 1rem', minHeight: 'auto', fontSize: '0.9rem' }}>
              Logout
            </button>
          </div>

          <div className="dashboard-grid" style={{ marginTop: '2.5rem' }}>
            <article className="metric-card">
              <h3 style={{ fontSize: '1rem', color: 'var(--muted)', margin: 0 }}>Attendance</h3>
              <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: '0.5rem 0 0', color: 'var(--primary)' }}>{attendancePct}%</p>
              <div style={{ height: '6px', background: '#e2e8f0', borderRadius: '3px', marginTop: '0.5rem', overflow: 'hidden' }}>
                <div style={{ width: `${attendancePct}%`, height: '100%', background: 'var(--primary)' }} />
              </div>
            </article>
            <article className="metric-card">
              <h3 style={{ fontSize: '1rem', color: 'var(--muted)', margin: 0 }}>Current Semester</h3>
              <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: '0.5rem 0 0', color: 'var(--text)' }}>Semester {student.semester}</p>
            </article>
            <article className="metric-card">
              <h3 style={{ fontSize: '1rem', color: 'var(--muted)', margin: 0 }}>Pending Fees</h3>
              <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: '0.5rem 0 0', color: '#b91c1c' }}>
                ₹{fees ? fees.pendingBalance.toLocaleString() : '0'}
              </p>
            </article>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '2rem', marginTop: '2.5rem' }}>
            <article className="table-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}>
                <Award size={22} color="var(--primary)" /> Subject-wise Performance
              </h3>
              <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1.5rem' }}>
                <thead>
                  <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
                    <th style={{ padding: '0.75rem 0.5rem' }}>Subject</th>
                    <th style={{ padding: '0.75rem 0.5rem', textAlign: 'right' }}>Total Marks</th>
                    <th style={{ padding: '0.75rem 0.5rem', textAlign: 'right' }}>Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {marks.length === 0 && (
                    <tr><td colSpan={3} style={{ padding: '1rem 0.5rem', color: 'var(--muted)' }}>No marks recorded yet.</td></tr>
                  )}
                  {marks.map((m, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '0.75rem 0.5rem', fontWeight: 'bold' }}>{m.subject}</td>
                      <td style={{ padding: '0.75rem 0.5rem', textAlign: 'right', fontWeight: 'bold', color: m.totalMarks >= 75 ? 'green' : 'orange' }}>{m.totalMarks}</td>
                      <td style={{ padding: '0.75rem 0.5rem', textAlign: 'right' }}>{m.grade || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </article>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <article className="table-card" style={{ padding: '1.5rem' }}>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}>
                  <Bell size={22} color="var(--primary)" /> Campus Notices
                </h3>
                <ul className="notice-list" style={{ marginTop: '1rem' }}>
                  {notices.length === 0 && <li style={{ color: 'var(--muted)' }}>No notices at this time.</li>}
                  {notices.map((n, idx) => (
                    <li key={idx}><strong>{n.title}:</strong> {n.content}</li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
