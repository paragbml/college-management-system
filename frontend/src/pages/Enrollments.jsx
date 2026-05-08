import React, { useEffect, useState } from 'react';
import { getEnrollments, addEnrollment, getStudents, getCourses } from '../api';

const Enrollments = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [formData, setFormData] = useState({ student_id: '', course_id: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    getEnrollments().then(res => setEnrollments(res.data)).catch(console.error);
    getStudents().then(res => setStudents(res.data)).catch(console.error);
    getCourses().then(res => setCourses(res.data)).catch(console.error);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addEnrollment(formData).then(() => {
      setMessage('Enrollment successful!');
      setFormData({ student_id: '', course_id: '' });
      fetchData();
      setTimeout(() => setMessage(''), 3000);
    }).catch(err => {
      setMessage('Error: Student might already be enrolled in this course.');
      setTimeout(() => setMessage(''), 3000);
    });
  };

  return (
    <div>
      <div className="page-header">
        <h1>Enrollments Management</h1>
      </div>

      {message && <div className="glass-panel" style={{color: 'var(--secondary)', marginBottom: '1rem'}}>{message}</div>}

      <div className="glass-panel">
        <h3>Enroll Student</h3>
        <form onSubmit={handleSubmit} className="form-container">
          <div className="form-group">
            <label>Student</label>
            <select required value={formData.student_id} onChange={e => setFormData({...formData, student_id: e.target.value})}>
              <option value="">Select Student</option>
              {students.map(s => (
                <option key={s.student_id} value={s.student_id}>{s.name} ({s.email})</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Course</label>
            <select required value={formData.course_id} onChange={e => setFormData({...formData, course_id: e.target.value})}>
              <option value="">Select Course</option>
              {courses.map(c => (
                <option key={c.course_id} value={c.course_id}>{c.course_name} ({c.course_code})</option>
              ))}
            </select>
          </div>
          <div className="form-group" style={{alignSelf: 'end'}}>
            <button type="submit" className="btn btn-primary">Enroll</button>
          </div>
        </form>
      </div>

      <div className="glass-panel">
        <h3>Enrollment List</h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Student Name</th>
              <th>Course Name</th>
              <th>Enrollment Date</th>
            </tr>
          </thead>
          <tbody>
            {enrollments.map(e => (
              <tr key={e.enrollment_id}>
                <td>{e.enrollment_id}</td>
                <td>{e.student_name}</td>
                <td>{e.course_name}</td>
                <td>{new Date(e.enrollment_date).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Enrollments;
