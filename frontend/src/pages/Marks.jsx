import React, { useEffect, useState } from 'react';
import { getMarks, addMark, getStudents, getCourses } from '../api';

const Marks = () => {
  const [marks, setMarks] = useState([]);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [formData, setFormData] = useState({ student_id: '', course_id: '', marks_obtained: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    getMarks().then(res => setMarks(res.data)).catch(console.error);
    getStudents().then(res => setStudents(res.data)).catch(console.error);
    getCourses().then(res => setCourses(res.data)).catch(console.error);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addMark(formData).then(() => {
      setFormData({ student_id: '', course_id: '', marks_obtained: '' });
      fetchData();
    });
  };

  return (
    <div>
      <div className="page-header">
        <h1>Marks Management</h1>
      </div>

      <div className="glass-panel">
        <h3>Add Marks (Grade auto-calculated by Trigger)</h3>
        <form onSubmit={handleSubmit} className="form-container">
          <div className="form-group">
            <label>Student</label>
            <select required value={formData.student_id} onChange={e => setFormData({...formData, student_id: e.target.value})}>
              <option value="">Select Student</option>
              {students.map(s => <option key={s.student_id} value={s.student_id}>{s.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Course</label>
            <select required value={formData.course_id} onChange={e => setFormData({...formData, course_id: e.target.value})}>
              <option value="">Select Course</option>
              {courses.map(c => <option key={c.course_id} value={c.course_id}>{c.course_name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Marks Obtained (0-100)</label>
            <input type="number" min="0" max="100" required value={formData.marks_obtained} onChange={e => setFormData({...formData, marks_obtained: e.target.value})} />
          </div>
          <div className="form-group" style={{alignSelf: 'end'}}>
            <button type="submit" className="btn btn-primary">Add Marks</button>
          </div>
        </form>
      </div>

      <div className="glass-panel">
        <h3>Marks List</h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Student Name</th>
              <th>Course Name</th>
              <th>Marks</th>
              <th>Grade</th>
            </tr>
          </thead>
          <tbody>
            {marks.map(m => (
              <tr key={m.mark_id}>
                <td>{m.mark_id}</td>
                <td>{m.student_name}</td>
                <td>{m.course_name}</td>
                <td>{m.marks_obtained}</td>
                <td>
                  <span className={`badge ${['A', 'B'].includes(m.grade) ? 'badge-success' : m.grade === 'F' ? 'badge-danger' : 'badge-warning'}`}>
                    {m.grade}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Marks;
