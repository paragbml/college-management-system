import React, { useEffect, useState } from 'react';
import { getDepartments, addDepartment } from '../api';

const Departments = () => {
  const [departments, setDepartments] = useState([]);
  const [departmentName, setDepartmentName] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    getDepartments().then(res => setDepartments(res.data)).catch(console.error);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addDepartment({ department_name: departmentName }).then(() => {
      setDepartmentName('');
      fetchData();
    });
  };

  return (
    <div>
      <div className="page-header">
        <h1>Departments Management</h1>
      </div>
      <div className="glass-panel">
        <h3>Add New Department</h3>
        <form onSubmit={handleSubmit} className="form-container">
          <div className="form-group">
            <label>Department Name</label>
            <input type="text" required value={departmentName} onChange={e => setDepartmentName(e.target.value)} />
          </div>
          <div className="form-group" style={{alignSelf: 'end'}}>
            <button type="submit" className="btn btn-primary">Add Department</button>
          </div>
        </form>
      </div>
      <div className="glass-panel">
        <h3>Department List</h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Department Name</th>
            </tr>
          </thead>
          <tbody>
            {departments.map(d => (
              <tr key={d.department_id}>
                <td>{d.department_id}</td>
                <td>{d.department_name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Departments;
