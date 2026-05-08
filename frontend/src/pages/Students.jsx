import React, { useEffect, useState } from 'react';
import { getStudents, addStudent, deleteStudent, getDepartments } from '../api';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', dob: '', department_id: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    getStudents().then(res => setStudents(res.data)).catch(console.error);
    getDepartments().then(res => setDepartments(res.data)).catch(console.error);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addStudent(formData).then(() => {
      setMessage('Student added successfully!');
      setFormData({ name: '', email: '', phone: '', dob: '', department_id: '' });
      fetchData();
      setTimeout(() => setMessage(''), 3000);
    }).catch(err => {
      setMessage('Error adding student');
    });
  };

  const handleDelete = (id) => {
    if(window.confirm('Are you sure you want to delete this student?')) {
      deleteStudent(id).then(() => {
        setMessage('Student deleted successfully!');
        fetchData();
        setTimeout(() => setMessage(''), 3000);
      });
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Students Management</h1>
      </div>

      {message && <div className="glass-panel" style={{color: 'var(--secondary)', marginBottom: '1rem'}}>{message}</div>}

      <div className="glass-panel">
        <h3>Add New Student</h3>
        <form onSubmit={handleSubmit} className="form-container">
          <div className="form-group">
            <label>Name</label>
            <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input type="text" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Date of Birth</label>
            <input type="date" value={formData.dob} onChange={e => setFormData({...formData, dob: e.target.value})} />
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
          <div className="form-group" style={{alignSelf: 'end'}}>
            <button type="submit" className="btn btn-primary">Add Student</button>
          </div>
        </form>
      </div>

      <div className="glass-panel">
        <h3>Student List</h3>
        <div style={{overflowX: 'auto'}}>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map(s => (
                <tr key={s.student_id}>
                  <td>{s.student_id}</td>
                  <td>{s.name}</td>
                  <td>{s.email}</td>
                  <td>{s.department_name}</td>
                  <td>
                    <button className="btn btn-danger" onClick={() => handleDelete(s.student_id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Students;
