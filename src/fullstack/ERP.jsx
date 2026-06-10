import React, { useEffect, useState } from 'react';
import StudentDashboard from './StudentDashboard';
import TeacherDashboard from './TeacherDashboard';

export default function ERP() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('bullsworthUser');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        localStorage.removeItem('bullsworthUser');
        window.location.href = '/fullstack/login';
      }
    } else {
      window.location.href = '/fullstack/login';
    }
  }, []);

  if (!user) return null;

  if (user.role === 'admin') {
    window.location.href = '/fullstack/admin';
    return null;
  }

  if (user.role === 'student') {
    return <StudentDashboard />;
  } else if (user.role === 'teacher') {
    return <TeacherDashboard />;
  } else {
    return <div style={{ textAlign: 'center', marginTop: '5rem' }}>Role not recognized.</div>;
  }
}
