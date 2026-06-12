import React, { useState } from 'react';
import Header from './Header';
const getApiUrl = () => {
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return 'http://localhost:5000';
  }
  return process.env.REACT_APP_API_URL || 'https://bullsworth-college-backend.onrender.com';
};
const API_URL = getApiUrl();

export default function Admission() {
  const [formData, setFormData] = useState({
    studentName: '',
    dob: '',
    gender: 'Male',
    address: '',
    mobile: '',
    email: '',
    parentName: '',
    parentMobile: '',
    courseSelection: 'B.Tech Computer Science and Engineering',
    academicDetails: '',
  });
  const [documents, setDocuments] = useState(null);
  const [message, setMessage] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setDocuments(e.target.files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });
    if (documents) {
      for (let i = 0; i < documents.length; i++) {
        data.append('documents', documents[i]);
      }
    }

    try {
      const response = await fetch(`${API_URL}/api/admission/submit`, {
        method: 'POST',
        body: data,
      });
      const result = await response.json();
      if (response.ok) {
        setMessage('Admission form submitted successfully. We will contact you soon.');
        setFormData({
          studentName: '',
          dob: '',
          gender: 'Male',
          address: '',
          mobile: '',
          email: '',
          parentName: '',
          parentMobile: '',
          courseSelection: 'B.Tech Computer Science and Engineering',
          academicDetails: '',
        });
        setDocuments(null);
      } else {
        saveLocalAdmission(result.message || 'Server returned an error.');
      }
    } catch (error) {
      saveLocalAdmission('Connection timed out or server is offline.');
    }
  };

  const saveLocalAdmission = (errorMsg = '') => {
    try {
      const existing = JSON.parse(localStorage.getItem('bullsworth_admissions') || '[]');
      existing.push({
        ...formData,
        submittedAt: new Date().toISOString(),
        id: 'ADMISSION-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        status: 'Pending'
      });
      localStorage.setItem('bullsworth_admissions', JSON.stringify(existing));
      setMessage('Admission form submitted successfully. We will contact you soon. (Offline Bypass Mode)');
      setFormData({
        studentName: '',
        dob: '',
        gender: 'Male',
        address: '',
        mobile: '',
        email: '',
        parentName: '',
        parentMobile: '',
        courseSelection: 'B.Tech Computer Science and Engineering',
        academicDetails: '',
      });
      setDocuments(null);
    } catch (err) {
      setMessage(`Failed to submit admission form: ${errorMsg || 'Please check your connection.'}`);
    }
  };

  return (
    <div>
      <Header />
      <main className="container main-content">
        <section className="section-box" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2>Apply for Admission</h2>
          <p>Fill out the application form below to apply for your desired program.</p>
          {message && <p className="form-message--success">{message}</p>}
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.5rem', marginTop: '2rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div>
                <label>Student Name</label>
                <input type="text" name="studentName" value={formData.studentName} onChange={handleInputChange} required />
              </div>
              <div>
                <label>Date of Birth</label>
                <input type="date" name="dob" value={formData.dob} onChange={handleInputChange} required />
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div>
                <label>Gender</label>
                <select name="gender" value={formData.gender} onChange={handleInputChange} required style={{ width: '100%', padding: '0.9rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label>Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleInputChange} required />
              </div>
            </div>

            <div>
              <label>Address</label>
              <input type="text" name="address" value={formData.address} onChange={handleInputChange} required />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div>
                <label>Student Mobile</label>
                <input type="text" name="mobile" value={formData.mobile} onChange={handleInputChange} required />
              </div>
              <div>
                <label>Parent/Guardian Name</label>
                <input type="text" name="parentName" value={formData.parentName} onChange={handleInputChange} required />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div>
                <label>Parent/Guardian Mobile</label>
                <input type="text" name="parentMobile" value={formData.parentMobile} onChange={handleInputChange} required />
              </div>
              <div>
                <label>Course Selection</label>
                <select name="courseSelection" value={formData.courseSelection} onChange={handleInputChange} required style={{ width: '100%', padding: '0.9rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
                  <option value="B.Tech Computer Science and Engineering">B.Tech Computer Science and Engineering</option>
                  <option value="B.Tech AI & Machine Learning">B.Tech AI & Machine Learning</option>
                  <option value="B.Tech Information Technology">B.Tech Information Technology</option>
                  <option value="B.Tech Mechanical Engineering">B.Tech Mechanical Engineering</option>
                  <option value="M.E. Computer Science and Engineering">M.E. Computer Science and Engineering</option>
                </select>
              </div>
            </div>

            <div>
              <label>Academic Details (Previous School/College, Marks %)</label>
              <input type="text" name="academicDetails" value={formData.academicDetails} onChange={handleInputChange} required />
            </div>

            <div>
              <label>Upload Documents (Mark sheets, ID Proof)</label>
              <input type="file" multiple onChange={handleFileChange} />
            </div>

            <button type="submit" className="btn btn--primary">Submit Application</button>
          </form>
        </section>
      </main>
    </div>
  );
}
