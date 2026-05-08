import React, { useEffect, useState } from 'react';
import { getAttendance, addAttendance, getStudents, getCourses, getAttendancePercentage } from '../api';

const Attendance = () => {
  const [attendanceList, setAttendanceList] = useState([]);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [formData, setFormData] = useState({ student_id: '', course_id: '', status: 'Present' });
  const [percData, setPercData] = useState({ student_id: '', course_id: '' });
  const [percentageResult, setPercentageResult] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    getAttendance().then(res => setAttendanceList(res.data)).catch(console.error);
    getStudents().then(res => setStudents(res.data)).catch(console.error);
    getCourses().then(res => setCourses(res.data)).catch(console.error);
  };

  const handleMarkAttendance = (e) => {
    e.preventDefault();
    addAttendance(formData).then(() => {
      setFormData({ student_id: '', course_id: '', status: 'Present' });
      fetchData();
    });
  };

  const handleCheckPercentage = (e) => {
    e.preventDefault();
    if (percData.student_id && percData.course_id) {
      getAttendancePercentage(percData.student_id, percData.course_id)
        .then(res => setPercentageResult(res.data.percentage))
        .catch(console.error);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Attendance Management</h1>
      </div>

      <div className="glass-panel">
        <h3>Mark Attendance</h3>
        <form onSubmit={handleMarkAttendance} className="form-container">
          <div className="form-group">
            <label>Student</label>
            <select required value={formData.student_id} onChange={e => setFormData({...formData, student_id: e.target.value})}>
              <option value="">Select Student</option>
              {students.map(s => (
                <option key={s.student_id} value={s.student_id}>{s.name}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Course</label>
            <select required value={formData.course_id} onChange={e => setFormData({...formData, course_id: e.target.value})}>
              <option value="">Select Course</option>
              {courses.map(c => (
                <option key={c.course_id} value={c.course_id}>{c.course_name}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Status</label>
            <select required value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
            </select>
          </div>
          <div className="form-group" style={{alignSelf: 'end'}}>
            <button type="submit" className="btn btn-primary">Mark</button>
          </div>
        </form>
      </div>

      <div className="glass-panel">
        <h3>Check Attendance Percentage (Function Demo)</h3>
        <form onSubmit={handleCheckPercentage} className="form-container">
          <div className="form-group">
            <label>Student</label>
            <select required value={percData.student_id} onChange={e => setPercData({...percData, student_id: e.target.value})}>
              <option value="">Select Student</option>
              {students.map(s => <option key={s.student_id} value={s.student_id}>{s.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Course</label>
            <select required value={percData.course_id} onChange={e => setPercData({...percData, course_id: e.target.value})}>
              <option value="">Select Course</option>
              {courses.map(c => <option key={c.course_id} value={c.course_id}>{c.course_name}</option>)}
            </select>
          </div>
          <div className="form-group" style={{alignSelf: 'end'}}>
            <button type="submit" className="btn btn-primary">Check %</button>
          </div>
          {percentageResult !== null && (
            <div className="form-group" style={{alignSelf: 'end', color: 'var(--secondary)', fontWeight: 'bold'}}>
              Result: {percentageResult}%
            </div>
          )}
        </form>
      </div>

      <div className="glass-panel">
        <h3>Attendance Records</h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Date</th>
              <th>Student</th>
              <th>Course</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {attendanceList.map(a => (
              <tr key={a.attendance_id}>
                <td>{a.attendance_id}</td>
                <td>{new Date(a.attendance_date).toLocaleDateString()}</td>
                <td>{a.student_name}</td>
                <td>{a.course_name}</td>
                <td>
                  <span className={`badge ${a.status === 'Present' ? 'badge-success' : 'badge-danger'}`}>
                    {a.status}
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

export default Attendance;
