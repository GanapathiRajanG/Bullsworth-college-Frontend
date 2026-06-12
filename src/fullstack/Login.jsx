import React, { useEffect, useState } from 'react';
import './fullstack.css';

const getApiUrl = () => {
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return 'http://localhost:5000';
  }
  return process.env.REACT_APP_API_URL || 'http://localhost:5000';
};
const API_URL = getApiUrl();

export default function Login({ onLogin, savedCredentials }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (savedCredentials?.email) setEmail(savedCredentials.email);
    if (savedCredentials?.password) setPassword(savedCredentials.password);

    const params = new URLSearchParams(window.location.search);
    if (params.get('message') === 'banned') {
      setMessage('This account has been banned by the administrator.');
    }
  }, [savedCredentials]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const inputId = email.trim();
    if (!inputId || !password) {
      setMessage('Please enter both User ID/Email and password.');
      return;
    }

    // Try backend authentication first
    setMessage('Signing in...');
    setStatus('');

    let emailToSend = inputId;
    const isRollNo = /^[24CScs0-9]{7}$/i.test(inputId); // 24CS001
    const isStaffId = /^[BWCbwc0-9]{6}$/i.test(inputId); // BWC001
    if (!inputId.includes('@') && (isRollNo || isStaffId)) {
      emailToSend = `${inputId.toLowerCase()}@bullsworth.edu`;
    }

    try {
      const response = await fetch(`${API_URL}/api/user/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailToSend, password }),
      });

      const data = await response.json();
      if (response.ok) {
        setStatus('Welcome back! Redirecting...');
        setMessage('');
        localStorage.setItem('bullsworthToken', data.token);
        localStorage.setItem('bullsworthUser', JSON.stringify(data.user));

        if (onLogin) onLogin({ email: inputId, password });

        window.setTimeout(() => {
          if (data.user.role === 'admin') {
            window.location.href = '/fullstack/admin';
          } else {
            window.location.href = '/fullstack/erp';
          }
        }, 800);
        return;
      } else {
        if (response.status === 403 || data.message?.toLowerCase().includes('ban')) {
          setMessage(data.message || 'Your account has been banned.');
          return;
        }
        if (response.status === 401) {
          setMessage(data.message || 'Invalid credentials.');
          return;
        }
      }
    } catch (error) {
      console.warn('Backend login connection failed, trying client-side bypass fallback...', error);
    }

    // FRONTEND DIRECT BYPASS FOR ADMIN & MOCK ACCOUNTS (FALLBACK MODE)
    const upperId = inputId.toUpperCase();

    // Check locally registered bypass users
    let localUsers = [];
    try {
      localUsers = JSON.parse(localStorage.getItem('bullsworth_local_users') || '[]');
    } catch (e) {
      localUsers = [];
    }
    const localUser = localUsers.find(
      (u) => u.email.toLowerCase() === inputId.toLowerCase() || u.id === upperId
    );
    if (localUser) {
      if (password !== localUser.password) {
        setMessage('Invalid password.');
        return;
      }
      setStatus(`Welcome back, ${localUser.firstname}! (Offline Mode) Redirecting...`);
      setMessage('');
      localStorage.setItem('bullsworthToken', `mock-local-token-${localUser.id}`);
      localStorage.setItem('bullsworthUser', JSON.stringify({
        id: localUser.id,
        name: `${localUser.firstname} ${localUser.lastname}`,
        firstname: localUser.firstname,
        lastname: localUser.lastname,
        email: localUser.email,
        role: localUser.role,
        program: 'B.Tech Computer Science & Engineering',
        semester: 2,
        attendance: 85,
        fees: 25000,
        marks: [
          { subject: 'Data Structures', score: 88 },
          { subject: 'Digital Electronics', score: 90 },
          { subject: 'Discrete Mathematics', score: 85 }
        ],
        department: 'Computer Science and Engineering',
        courseAverage: 85,
        classCount: 65,
        assignmentsCount: 4,
        timetable: [
          { day: 'Monday', slot1: 'Data Structures', slot2: 'Lab Session 1', slot3: 'Office Hours' },
          { day: 'Tuesday', slot1: 'Digital Design', slot2: 'Research Review', slot3: 'Project Mentoring' }
        ]
      }));
      window.setTimeout(() => {
        if (localUser.role === 'admin') {
          window.location.href = '/fullstack/admin';
        } else {
          window.location.href = '/fullstack/erp';
        }
      }, 800);
      return;
    }

    if (upperId.toLowerCase() === 'suryasekar626@gmail.com' && password === 'surya@123') {
      setStatus('Welcome back, Admin! (Mock Mode) Redirecting...');
      setMessage('');
      localStorage.setItem('bullsworthToken', 'mock-admin-token-12345');
      localStorage.setItem('bullsworthUser', JSON.stringify({
        id: 'admin-bypass-id-9999',
        firstname: 'Surya',
        lastname: 'Sekar',
        email: 'suryasekar626@gmail.com',
        role: 'admin',
      }));
      window.setTimeout(() => {
        window.location.href = '/fullstack/admin';
      }, 800);
      return;
    }

    let formattedId = upperId;
    const studentMatch = upperId.match(/^24CS(\d+)$/);
    if (studentMatch) {
      formattedId = `24CS${studentMatch[1].padStart(3, '0')}`;
    }
    const teacherMatch = upperId.match(/^BWC(\d+)$/);
    if (teacherMatch) {
      formattedId = `BWC${teacherMatch[1].padStart(3, '0')}`;
    }

    // Student ERP Check
    if (formattedId.startsWith('24CS')) {
      let studentsList = [];
      try {
        const stored = localStorage.getItem('bullsworth_students');
        studentsList = stored ? JSON.parse(stored) : [];
      } catch (e) {
        studentsList = [];
      }

      if (!Array.isArray(studentsList) || studentsList.length === 0) {
        const defaultStudents = [];
        for (let i = 1; i <= 20; i++) {
          const rollNo = `24CS${String(i).padStart(3, '0')}`;
          defaultStudents.push({
            id: rollNo,
            name: `Student Name ${i}`,
            password: 'student123',
            role: 'student',
            status: 'Active',
            program: 'B.Tech Computer Science & Engineering',
            semester: 2,
            attendance: 82 + (i % 13),
            fees: 25000 + (i * 500),
            marks: [
              { subject: 'Data Structures', score: 75 + (i % 20) },
              { subject: 'Digital Electronics', score: 80 + (i % 15) },
              { subject: 'Discrete Mathematics', score: 70 + (i % 25) }
            ]
          });
        }
        localStorage.setItem('bullsworth_students', JSON.stringify(defaultStudents));
        studentsList = defaultStudents;
      }

      const student = studentsList.find(s => s.id === formattedId);
      if (student) {
        if (password !== 'student123') {
          setMessage('Invalid password for student.');
          return;
        }
        if (student.status === 'Banned') {
          setMessage('This account has been banned by the administrator.');
          return;
        }
        
        setStatus('Welcome, Student! (Mock Mode) Redirecting...');
        setMessage('');
        localStorage.setItem('bullsworthToken', `mock-student-token-${student.id}`);
        localStorage.setItem('bullsworthUser', JSON.stringify({
          id: student.id,
          name: student.name,
          role: 'student',
          program: student.program,
          semester: student.semester,
          attendance: student.attendance,
          fees: student.fees,
          marks: student.marks
        }));
        window.setTimeout(() => {
          window.location.href = '/fullstack/erp';
        }, 800);
        return;
      } else {
        setMessage(`Student Roll No ${formattedId} not found.`);
        return;
      }
    }

    // Teacher ERP Check
    if (formattedId.startsWith('BWC')) {
      let teachersList = [];
      try {
        const stored = localStorage.getItem('bullsworth_teachers');
        teachersList = stored ? JSON.parse(stored) : [];
      } catch (e) {
        teachersList = [];
      }

      if (!Array.isArray(teachersList) || teachersList.length === 0) {
        const defaultTeachers = [];
        for (let i = 1; i <= 25; i++) {
          const staffId = `BWC${String(i).padStart(3, '0')}`;
          defaultTeachers.push({
            id: staffId,
            name: `Faculty Member ${i}`,
            password: 'teacher123',
            role: 'teacher',
            status: 'Active',
            department: 'Computer Science and Engineering',
            courseAverage: 80 + (i % 10),
            classCount: 60 + i,
            assignmentsCount: 4 + (i % 3),
            timetable: [
              { day: 'Monday', slot1: 'Data Structures', slot2: 'Lab Session 1', slot3: 'Office Hours' },
              { day: 'Tuesday', slot1: 'Digital Design', slot2: 'Research Review', slot3: 'Project Mentoring' }
            ]
          });
        }
        localStorage.setItem('bullsworth_teachers', JSON.stringify(defaultTeachers));
        teachersList = defaultTeachers;
      }

      const teacher = teachersList.find(t => t.id === formattedId);
      if (teacher) {
        if (password !== 'teacher123') {
          setMessage('Invalid password for teacher.');
          return;
        }
        if (teacher.status === 'Banned') {
          setMessage('This account has been banned by the administrator.');
          return;
        }

        setStatus('Welcome, Faculty! (Mock Mode) Redirecting...');
        setMessage('');
        localStorage.setItem('bullsworthToken', `mock-teacher-token-${teacher.id}`);
        localStorage.setItem('bullsworthUser', JSON.stringify({
          id: teacher.id,
          name: teacher.name,
          role: 'teacher',
          department: teacher.department,
          courseAverage: teacher.courseAverage,
          classCount: teacher.classCount,
          assignmentsCount: teacher.assignmentsCount,
          timetable: teacher.timetable
        }));
        window.setTimeout(() => {
          window.location.href = '/fullstack/erp';
        }, 800);
        return;
      } else {
        setMessage(`Faculty ID ${formattedId} not found.`);
        return;
      }
    }

    setMessage('Login failed. Server is currently offline and this account is not in the offline bypass cache.');
  };

  return (
    <div className="page page--auth">
      <div className="auth-card">
        <img src="/fullstack/logo.png" alt="BULLSWORTH Logo" className="auth-logo" />
        <h1>College Portal</h1>
        <p>Sign in to continue to your college dashboard.</p>
        <form onSubmit={handleSubmit} className="form">
          <label>
            Roll No / Staff ID / Email
            <input
              id="loginEmail"
              type="text"
              placeholder="e.g., 24CS001, BWC001, or Email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="username"
            />
          </label>
          <label>
            Password
            <input
              id="loginPassword"
              type="password"
              placeholder="Enter your password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
            />
          </label>
          <p className={`form-message ${status ? 'form-message--success' : ''}`}>{status || message}</p>
          <button type="submit" className="btn btn--primary">Login</button>
        </form>
        <div className="auth-links">
          <a href="/fullstack/forgot-password">Forgot Password?</a>
          <a href="/fullstack/signup">Create an account</a>
        </div>
      </div>
    </div>
  );
}
