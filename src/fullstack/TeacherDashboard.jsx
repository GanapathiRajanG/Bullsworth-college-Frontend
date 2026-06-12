import React, { useState, useEffect } from 'react';
import './fullstack.css';
import Header from './Header';
import { Bell, Calendar } from 'lucide-react';

const getApiUrl = () => {
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return 'http://localhost:5000';
  }
  return process.env.REACT_APP_API_URL || 'http://localhost:5000';
};
const API_URL = getApiUrl();

export default function TeacherDashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('bullsworthToken');
    if (!token) {
      window.location.href = '/fullstack/login';
      return;
    }

    if (token.startsWith('mock-teacher-token-') || token.startsWith('mock-local-token-')) {
      try {
        const storedUserObj = JSON.parse(localStorage.getItem('bullsworthUser') || '{}');
        const storedT = localStorage.getItem('bullsworth_teachers');
        const teachersList = storedT ? JSON.parse(storedT) : [];
        const currentTeacher = teachersList.find(t => `mock-teacher-token-${t.id}` === token) || storedUserObj;
        
        if (!currentTeacher || !currentTeacher.id) {
          localStorage.removeItem('bullsworthToken');
          localStorage.removeItem('bullsworthUser');
          window.location.href = '/fullstack/login';
          return;
        }
        if (currentTeacher.status === 'Banned') {
          localStorage.removeItem('bullsworthToken');
          localStorage.removeItem('bullsworthUser');
          window.location.href = '/fullstack/login?message=banned';
          return;
        }

        const nameParts = (currentTeacher.name || `${currentTeacher.firstname || ''} ${currentTeacher.lastname || ''}`).trim().split(' ');
        const firstname = nameParts[0] || 'Faculty';
        const lastname = nameParts.slice(1).join(' ') || '';

        setData({
          user: { firstname, lastname, email: currentTeacher.email || `${(currentTeacher.id || '').toLowerCase()}@bullsworth.edu` },
          teacher: {
            department: currentTeacher.department || 'Computer Science and Engineering',
            timetable: currentTeacher.timetable || []
          },
          notices: [
            { title: 'Faculty Meeting', content: 'A general faculty meeting is scheduled for Wednesday at 3:00 PM in the seminar hall.' },
            { title: 'Mid-Term Grades due', content: 'Please submit mid-term grading reports by next Friday afternoon.' }
          ],
          assignments: [
            { id: 1, title: 'Data Structures Assignment 1', dueDate: 'June 14th' },
            { id: 2, title: 'Logic Gates Simulation Lab', dueDate: 'June 18th' }
          ],
          stats: {
            totalStudents: currentTeacher.classCount || 60
          }
        });
      } catch (err) {
        console.error('Error loading mock teacher', err);
        setError('Failed to load mock faculty profile.');
      }
      return;
    }

    fetch(`${API_URL}/api/erp/teacher-profile`, {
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
            throw new Error(err.error || err.message || 'Failed to load faculty profile.');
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

  const { user, teacher, notices, assignments, stats } = data;

  return (
    <div>
      <Header />
      <main className="container page-content">
        <section className="section-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1>Welcome, {user.firstname} {user.lastname}</h1>
              <p style={{ color: 'var(--muted)', marginTop: '0.25rem' }}>Dept: {teacher.department}</p>
            </div>
            <button type="button" onClick={handleLogout} className="btn btn--secondary" style={{ padding: '0.4rem 1rem', minHeight: 'auto', fontSize: '0.9rem' }}>
              Logout
            </button>
          </div>

          <div className="dashboard-grid" style={{ marginTop: '2.5rem' }}>
            <article className="metric-card">
              <h3 style={{ fontSize: '1rem', color: 'var(--muted)', margin: 0 }}>Total Students</h3>
              <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: '0.5rem 0 0', color: 'var(--primary)' }}>{stats.totalStudents}</p>
            </article>
            <article className="metric-card">
              <h3 style={{ fontSize: '1rem', color: 'var(--muted)', margin: 0 }}>Active Assignments</h3>
              <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: '0.5rem 0 0', color: 'var(--text)' }}>{assignments.length}</p>
            </article>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '2rem', marginTop: '2.5rem' }}>
            <article className="table-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}>
                <Calendar size={22} color="var(--primary)" /> Teaching Schedule
              </h3>
              <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1.5rem' }}>
                <thead>
                  <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
                    <th style={{ padding: '0.75rem 0.5rem' }}>Day</th>
                    <th style={{ padding: '0.75rem 0.5rem' }}>Morning Session</th>
                    <th style={{ padding: '0.75rem 0.5rem' }}>Afternoon Session</th>
                    <th style={{ padding: '0.75rem 0.5rem' }}>Evening Slot</th>
                  </tr>
                </thead>
                <tbody>
                  {teacher.timetable.length === 0 && (
                    <tr><td colSpan={4} style={{ padding: '1rem 0.5rem', color: 'var(--muted)' }}>No timetable set yet.</td></tr>
                  )}
                  {teacher.timetable.map((t, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '0.75rem 0.5rem', fontWeight: 'bold' }}>{t.day}</td>
                      <td style={{ padding: '0.75rem 0.5rem' }}>{t.slot1}</td>
                      <td style={{ padding: '0.75rem 0.5rem' }}>{t.slot2}</td>
                      <td style={{ padding: '0.75rem 0.5rem' }}>{t.slot3 || 'Office Hours'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </article>

            <article className="table-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}>
                <Bell size={22} color="var(--primary)" /> Faculty Notices
              </h3>
              <ul className="notice-list" style={{ marginTop: '1rem' }}>
                {notices.length === 0 && <li style={{ color: 'var(--muted)' }}>No notices at this time.</li>}
                {notices.map((n, idx) => (
                  <li key={idx}><strong>{n.title}:</strong> {n.content}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}
