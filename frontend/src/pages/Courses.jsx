import React, { useEffect, useState } from 'react';
import { getCourses, addCourse, getDepartments, getFaculty } from '../api';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [formData, setFormData] = useState({ course_name: '', course_code: '', department_id: '', faculty_id: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    getCourses().then(res => setCourses(res.data)).catch(console.error);
    getDepartments().then(res => setDepartments(res.data)).catch(console.error);
    getFaculty().then(res => setFaculty(res.data)).catch(console.error);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addCourse(formData).then(() => {
      setFormData({ course_name: '', course_code: '', department_id: '', faculty_id: '' });
      fetchData();
    });
  };

  return (
    <div>
      <div className="page-header">
        <h1>Courses Management</h1>
      </div>
      <div className="glass-panel">
        <h3>Add New Course</h3>
        <form onSubmit={handleSubmit} className="form-container">
          <div className="form-group">
            <label>Course Name</label>
            <input type="text" required value={formData.course_name} onChange={e => setFormData({...formData, course_name: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Course Code</label>
            <input type="text" required value={formData.course_code} onChange={e => setFormData({...formData, course_code: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Department</label>
            <select required value={formData.department_id} onChange={e => setFormData({...formData, department_id: e.target.value})}>
              <option value="">Select Department</option>
              {departments.map(d => (
                <option key={d.department_id} value={d.department_id}>{d.department_name}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Faculty</label>
            <select value={formData.faculty_id} onChange={e => setFormData({...formData, faculty_id: e.target.value})}>
              <option value="">Select Faculty (Optional)</option>
              {faculty.map(f => (
                <option key={f.faculty_id} value={f.faculty_id}>{f.name}</option>
              ))}
            </select>
          </div>
          <div className="form-group" style={{alignSelf: 'end'}}>
            <button type="submit" className="btn btn-primary">Add Course</button>
          </div>
        </form>
      </div>
      <div className="glass-panel">
        <h3>Course List</h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Course Name</th>
              <th>Code</th>
              <th>Department</th>
              <th>Faculty</th>
            </tr>
          </thead>
          <tbody>
            {courses.map(c => (
              <tr key={c.course_id}>
                <td>{c.course_id}</td>
                <td>{c.course_name}</td>
                <td>{c.course_code}</td>
                <td>{c.department_name}</td>
                <td>{c.faculty_name || 'N/A'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Courses;
