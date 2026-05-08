import React, { useEffect, useState } from 'react';
import { getFaculty, addFaculty, getDepartments } from '../api';

const Faculty = () => {
  const [faculty, setFaculty] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', department_id: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    getFaculty().then(res => setFaculty(res.data)).catch(console.error);
    getDepartments().then(res => setDepartments(res.data)).catch(console.error);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addFaculty(formData).then(() => {
      setFormData({ name: '', email: '', department_id: '' });
      fetchData();
    });
  };

  return (
    <div>
      <div className="page-header">
        <h1>Faculty Management</h1>
      </div>
      <div className="glass-panel">
        <h3>Add New Faculty</h3>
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
            <label>Department</label>
            <select required value={formData.department_id} onChange={e => setFormData({...formData, department_id: e.target.value})}>
              <option value="">Select Department</option>
              {departments.map(d => (
                <option key={d.department_id} value={d.department_id}>{d.department_name}</option>
              ))}
            </select>
          </div>
          <div className="form-group" style={{alignSelf: 'end'}}>
            <button type="submit" className="btn btn-primary">Add Faculty</button>
          </div>
        </form>
      </div>
      <div className="glass-panel">
        <h3>Faculty List</h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
            </tr>
          </thead>
          <tbody>
            {faculty.map(f => (
              <tr key={f.faculty_id}>
                <td>{f.faculty_id}</td>
                <td>{f.name}</td>
                <td>{f.email}</td>
                <td>{f.department_name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Faculty;
