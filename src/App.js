import React, { useEffect, useState } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Homepage from './fullstack/Homepage';
import About from './fullstack/About';
import Departments from './fullstack/Departments';
import DepartmentDetails from './fullstack/DepartmentDetails';
import Contact from './fullstack/Contact';
import FAQ from './fullstack/FAQ';
import ForgotPassword from './fullstack/ForgotPassword';
import Privacy from './fullstack/Privacy';
import Signup from './fullstack/Signup';
import Terms from './fullstack/Terms';
import Login from './fullstack/Login';
import ERP from './fullstack/ERP';
import Admission from './fullstack/Admission';
import Admin from './fullstack/Admin';

function App() {
  const [savedCredentials, setSavedCredentials] = useState(null);

  useEffect(() => {
    // Initialize default Student and Teacher accounts if they are missing or incomplete
    let currentS = [];
    let currentT = [];
    try {
      currentS = JSON.parse(localStorage.getItem('bullsworth_students') || '[]');
      currentT = JSON.parse(localStorage.getItem('bullsworth_teachers') || '[]');
    } catch (e) {
      currentS = [];
      currentT = [];
    }

    if (!Array.isArray(currentS) || currentS.length < 20 || !Array.isArray(currentT) || currentT.length < 25) {
      const defaultStudents = [];
      for (let i = 1; i <= 20; i++) {
        const rollNo = `24CS${String(i).padStart(3, '0')}`;
        defaultStudents.push({
          id: rollNo,
          name: `Student Name ${i}`,
          password: 'student123',
          role: 'student',
          status: 'Active', // Active or Banned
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

      const defaultTeachers = [];
      for (let i = 1; i <= 25; i++) {
        const staffId = `BWC${String(i).padStart(3, '0')}`;
        defaultTeachers.push({
          id: staffId,
          name: `Faculty Member ${i}`,
          password: 'teacher123',
          role: 'teacher',
          status: 'Active', // Active or Banned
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

      localStorage.setItem('bullsworth_students', JSON.stringify(defaultStudents));
      localStorage.setItem('bullsworth_teachers', JSON.stringify(defaultTeachers));
      localStorage.setItem('bullsworth_initialized', 'true');
    }

    const stored = localStorage.getItem('loginCredentials');
    if (stored) {
      try {
        setSavedCredentials(JSON.parse(stored));
      } catch (error) {
        console.warn('Failed to parse saved credentials', error);
      }
    }
  }, []);

  const handleLogin = (credentials) => {
    localStorage.setItem('loginCredentials', JSON.stringify(credentials));
    setSavedCredentials(credentials);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/fullstack/home" element={<Homepage />} />
        <Route path="/fullstack/about" element={<About />} />
        <Route path="/fullstack/departments" element={<Departments />} />
        <Route path="/fullstack/departments/:deptId" element={<DepartmentDetails />} />
        <Route path="/fullstack/contact" element={<Contact />} />
        <Route path="/fullstack/faq" element={<FAQ />} />
        <Route path="/fullstack/forgot-password" element={<ForgotPassword />} />
        <Route path="/fullstack/privacy" element={<Privacy />} />
        <Route path="/fullstack/signup" element={<Signup />} />
        <Route path="/fullstack/terms" element={<Terms />} />
        <Route path="/fullstack/admission" element={<Admission />} />
        <Route path="/fullstack/erp" element={<ERP />} />
        <Route path="/fullstack/admin" element={<Admin />} />
        <Route
          path="/fullstack/login"
          element={<Login onLogin={handleLogin} savedCredentials={savedCredentials} />}
        />
        <Route path="*" element={<Homepage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
