import React, { useState, useEffect } from 'react';
import './fullstack.css';
import Header from './Header';
import { UserMinus, ShieldAlert, Eye, X } from 'lucide-react';

const getApiUrl = () => {
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return 'http://localhost:5000';
  }
  return process.env.REACT_APP_API_URL || 'http://localhost:5000';
};
const API_URL = getApiUrl();

export default function Admin() {
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null); // for 'Manage' details modal
  const [message, setMessage] = useState('');

  useEffect(() => {
    const storedUser = localStorage.getItem('bullsworthUser');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      if (user.role !== 'admin') {
        window.location.href = '/fullstack/login';
      }
    } else {
      window.location.href = '/fullstack/login';
    }

    loadData();
  }, []);

  const loadData = async () => {
    const token = localStorage.getItem('bullsworthToken');
    if (token) {
      try {
        const response = await fetch(`${API_URL}/api/admin/users`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (response.ok) {
          const data = await response.json();
          setStudents(data.students || []);
          setTeachers(data.teachers || []);
          if (data.students) {
            localStorage.setItem('bullsworth_students', JSON.stringify(data.students));
          }
          if (data.teachers) {
            localStorage.setItem('bullsworth_teachers', JSON.stringify(data.teachers));
          }
          return;
        }
      } catch (err) {
        console.error('Failed to load data from backend, falling back to local storage', err);
      }
    }

    let s = [];
    let t = [];
    try {
      const storedS = localStorage.getItem('bullsworth_students');
      s = storedS ? JSON.parse(storedS) : [];
    } catch (e) {
      s = [];
    }
    try {
      const storedT = localStorage.getItem('bullsworth_teachers');
      t = storedT ? JSON.parse(storedT) : [];
    } catch (e) {
      t = [];
    }
    setStudents(s);
    setTeachers(t);
  };

  const handleLogout = () => {
    localStorage.removeItem('bullsworthToken');
    localStorage.removeItem('bullsworthUser');
    window.location.href = '/';
  };

  // Toggle Ban / Unban
  const toggleBan = async (id, type, dbId) => {
    const token = localStorage.getItem('bullsworthToken');
    if (dbId && token) {
      try {
        const response = await fetch(`${API_URL}/api/admin/users/${dbId}/ban`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });
        const data = await response.json();
        if (response.ok) {
          setMessage(`${type === 'student' ? 'Student' : 'Teacher'} ${id} status changed to ${data.status}.`);
          loadData();
          if (selectedItem && selectedItem.id === id) {
            setSelectedItem(prev => ({ ...prev, status: data.status }));
          }
          return;
        }
      } catch (err) {
        console.error('Failed to ban via backend', err);
      }
    }

    const key = type === 'student' ? 'bullsworth_students' : 'bullsworth_teachers';
    const list = JSON.parse(localStorage.getItem(key) || '[]');
    const updated = list.map(item => {
      if (item.id === id) {
        const newStatus = item.status === 'Active' ? 'Banned' : 'Active';
        setMessage(`${type === 'student' ? 'Student' : 'Teacher'} ${id} status changed to ${newStatus}.`);
        return { ...item, status: newStatus };
      }
      return item;
    });
    localStorage.setItem(key, JSON.stringify(updated));
    loadData();
    if (selectedItem && selectedItem.id === id) {
      setSelectedItem(updated.find(item => item.id === id));
    }
  };

  // Delete ERP ID
  const deleteId = async (id, type, dbId) => {
    const token = localStorage.getItem('bullsworthToken');
    let backendDeleted = false;

    if (dbId && token) {
      try {
        const response = await fetch(`${API_URL}/api/admin/users/${dbId}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (response.ok) {
          backendDeleted = true;
        }
      } catch (err) {
        console.error('Failed to delete via backend', err);
      }
    }

    // Always clean up local storage lists to maintain consistency
    const key = type === 'student' ? 'bullsworth_students' : 'bullsworth_teachers';
    const list = JSON.parse(localStorage.getItem(key) || '[]');
    const updated = list.filter(item => item.id !== id);
    localStorage.setItem(key, JSON.stringify(updated));

    // Also clean up local registry of signed up users if present
    try {
      const localUsers = JSON.parse(localStorage.getItem('bullsworth_local_users') || '[]');
      const updatedLocal = localUsers.filter(u => u.id !== id && u.email.split('@')[0].toUpperCase() !== id);
      localStorage.setItem('bullsworth_local_users', JSON.stringify(updatedLocal));
    } catch (e) {}

    if (backendDeleted) {
      setMessage(`${type === 'student' ? 'Student' : 'Teacher'} account ${id} has been deleted from both database and local storage.`);
    } else {
      setMessage(`${type === 'student' ? 'Student' : 'Teacher'} account ${id} has been deleted locally.`);
    }

    loadData();
    if (selectedItem && selectedItem.id === id) {
      setSelectedItem(null);
    }
  };

  return (
    <div>
      <Header />
      <main className="container page-content">
        <section className="section-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h1>Admin Control Panel</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span className="department-tag" style={{ margin: 0, background: '#eff6ff', color: 'var(--primary)', fontWeight: 'bold' }}>Role: Administrator</span>
              <button type="button" onClick={handleLogout} className="btn btn--secondary" style={{ padding: '0.4rem 1rem', minHeight: 'auto', fontSize: '0.9rem' }}>
                Logout
              </button>
            </div>
          </div>
          <p style={{ color: 'var(--muted)', marginTop: '0.5rem' }}>Manage Student ERP IDs (24CS001 - 24CS020) and Teacher Staff IDs (BWC001 - BWC025). You can Ban, Delete, or Manage details.</p>

          {message && <p className="form-message--success" style={{ marginTop: '1.5rem', background: '#ecfdf5', padding: '0.75rem', borderRadius: '12px', border: '1px solid #a7f3d0' }}>{message}</p>}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2.5rem' }}>
            {/* Student Accounts column */}
            <article className="table-card" style={{ padding: '1.5rem' }}>
              <h2 style={{ fontSize: '1.4rem', marginBottom: '1rem', borderBottom: '2px solid var(--border)', paddingBottom: '0.5rem' }}>Student ERP IDs</h2>
              <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
                      <th style={{ padding: '0.75rem 0.5rem' }}>Roll No</th>
                      <th style={{ padding: '0.75rem 0.5rem' }}>Name</th>
                      <th style={{ padding: '0.75rem 0.5rem' }}>Status</th>
                      <th style={{ padding: '0.75rem 0.5rem', textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map(s => (
                      <tr key={s.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td style={{ padding: '0.75rem 0.5rem', fontWeight: 'bold' }}>{s.id}</td>
                        <td style={{ padding: '0.75rem 0.5rem', fontSize: '0.95rem' }}>{s.name}</td>
                        <td style={{ padding: '0.75rem 0.5rem' }}>
                          <span style={{ 
                            padding: '0.2rem 0.5rem', 
                            borderRadius: '999px', 
                            fontSize: '0.8rem', 
                            fontWeight: 'bold',
                            background: s.status === 'Active' ? '#d1fae5' : '#fee2e2',
                            color: s.status === 'Active' ? '#065f46' : '#991b1b'
                          }}>{s.status}</span>
                        </td>
                        <td style={{ padding: '0.75rem 0.5rem', textAlign: 'right' }}>
                          <div style={{ display: 'flex', gap: '0.35rem', justifyContent: 'flex-end' }}>
                            <button onClick={() => setSelectedItem({ ...s, type: 'student' })} className="btn btn--secondary" style={{ padding: '0.3rem 0.5rem', minHeight: 'auto', fontSize: '0.85rem' }} title="Manage/View">
                              <Eye size={15} />
                            </button>
                            <button onClick={() => toggleBan(s.id, 'student', s.dbId)} className="btn btn--secondary" style={{ padding: '0.3rem 0.5rem', minHeight: 'auto', fontSize: '0.85rem', color: '#b45309' }} title="Ban/Unban">
                              <ShieldAlert size={15} />
                            </button>
                            <button onClick={() => deleteId(s.id, 'student', s.dbId || s.studentDbId)} className="btn btn--secondary" style={{ padding: '0.3rem 0.5rem', minHeight: 'auto', fontSize: '0.85rem', color: '#b91c1c' }} title="Delete">
                              <UserMinus size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>

            {/* Teacher Accounts column */}
            <article className="table-card" style={{ padding: '1.5rem' }}>
              <h2 style={{ fontSize: '1.4rem', marginBottom: '1rem', borderBottom: '2px solid var(--border)', paddingBottom: '0.5rem' }}>Teacher ERP IDs</h2>
              <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
                      <th style={{ padding: '0.75rem 0.5rem' }}>Staff ID</th>
                      <th style={{ padding: '0.75rem 0.5rem' }}>Name</th>
                      <th style={{ padding: '0.75rem 0.5rem' }}>Status</th>
                      <th style={{ padding: '0.75rem 0.5rem', textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {teachers.map(t => (
                      <tr key={t.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td style={{ padding: '0.75rem 0.5rem', fontWeight: 'bold' }}>{t.id}</td>
                        <td style={{ padding: '0.75rem 0.5rem', fontSize: '0.95rem' }}>{t.name}</td>
                        <td style={{ padding: '0.75rem 0.5rem' }}>
                          <span style={{ 
                            padding: '0.2rem 0.5rem', 
                            borderRadius: '999px', 
                            fontSize: '0.8rem', 
                            fontWeight: 'bold',
                            background: t.status === 'Active' ? '#d1fae5' : '#fee2e2',
                            color: t.status === 'Active' ? '#065f46' : '#991b1b'
                          }}>{t.status}</span>
                        </td>
                        <td style={{ padding: '0.75rem 0.5rem', textAlign: 'right' }}>
                          <div style={{ display: 'flex', gap: '0.35rem', justifyContent: 'flex-end' }}>
                            <button onClick={() => setSelectedItem({ ...t, type: 'teacher' })} className="btn btn--secondary" style={{ padding: '0.3rem 0.5rem', minHeight: 'auto', fontSize: '0.85rem' }} title="Manage/View">
                              <Eye size={15} />
                            </button>
                            <button onClick={() => toggleBan(t.id, 'teacher', t.dbId)} className="btn btn--secondary" style={{ padding: '0.3rem 0.5rem', minHeight: 'auto', fontSize: '0.85rem', color: '#b45309' }} title="Ban/Unban">
                              <ShieldAlert size={15} />
                            </button>
                            <button onClick={() => deleteId(t.id, 'teacher', t.dbId || t.teacherDbId)} className="btn btn--secondary" style={{ padding: '0.3rem 0.5rem', minHeight: 'auto', fontSize: '0.85rem', color: '#b91c1c' }} title="Delete">
                              <UserMinus size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          </div>
        </section>

        {/* Modal for ERP Management Details */}
        {selectedItem && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(15,23,42,0.6)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000
          }}>
            <div className="section-box" style={{ width: 'min(500px, 90%)', padding: '2rem', position: 'relative' }}>
              <button onClick={() => setSelectedItem(null)} style={{ position: 'absolute', top: 15, right: 15, border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--secondary)' }}>
                <X size={20} />
              </button>
              
              <h2>Manage ERP Profile</h2>
              <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <strong style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>User ID / ID:</strong>
                  <div style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{selectedItem.id}</div>
                </div>
                <div>
                  <strong style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>Full Name:</strong>
                  <div style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{selectedItem.name}</div>
                </div>
                <div>
                  <strong style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>Password:</strong>
                  <div style={{ fontSize: '1.1rem', fontFamily: 'monospace' }}>{selectedItem.password}</div>
                </div>
                <div>
                  <strong style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>System Role:</strong>
                  <div style={{ fontSize: '1rem', textTransform: 'capitalize' }}>{selectedItem.role}</div>
                </div>
                <div>
                  <strong style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>Account Status:</strong>
                  <div>
                    <span style={{ 
                      padding: '0.2rem 0.5rem', 
                      borderRadius: '999px', 
                      fontSize: '0.85rem', 
                      fontWeight: 'bold',
                      background: selectedItem.status === 'Active' ? '#d1fae5' : '#fee2e2',
                      color: selectedItem.status === 'Active' ? '#065f46' : '#991b1b'
                    }}>{selectedItem.status}</span>
                  </div>
                </div>

                {selectedItem.type === 'student' ? (
                  <>
                    <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', marginTop: '0.5rem' }}>
                      <h4 style={{ margin: 0, color: 'var(--primary)' }}>Academic Snapshot</h4>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '0.5rem', fontSize: '0.9rem' }}>
                        <div><strong>Program:</strong> {selectedItem.program}</div>
                        <div><strong>Semester:</strong> {selectedItem.semester}</div>
                        <div><strong>Attendance:</strong> {selectedItem.attendance}%</div>
                        <div><strong>Pending Fees:</strong> ₹{selectedItem.fees}</div>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', marginTop: '0.5rem' }}>
                      <h4 style={{ margin: 0, color: 'var(--primary)' }}>Teaching Snapshot</h4>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '0.5rem', fontSize: '0.9rem' }}>
                        <div><strong>Department:</strong> {selectedItem.department}</div>
                        <div><strong>Class Count:</strong> {selectedItem.classCount} students</div>
                        <div><strong>Active Assignments:</strong> {selectedItem.assignmentsCount}</div>
                      </div>
                    </div>
                  </>
                )}

                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.5rem', justifyContent: 'flex-end' }}>
                  <button onClick={() => toggleBan(selectedItem.id, selectedItem.type, selectedItem.dbId)} className="btn btn--secondary" style={{ padding: '0.5rem 1rem', minHeight: 'auto', color: '#b45309' }}>
                    {selectedItem.status === 'Active' ? 'Ban Account' : 'Activate Account'}
                  </button>
                  <button onClick={() => deleteId(selectedItem.id, selectedItem.type, selectedItem.dbId || (selectedItem.type === 'student' ? selectedItem.studentDbId : selectedItem.teacherDbId))} className="btn btn--primary" style={{ padding: '0.5rem 1rem', minHeight: 'auto', background: '#b91c1c' }}>
                    Delete Account
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
