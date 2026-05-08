import React, { useEffect, useState } from 'react';
import { getDashboardStats } from '../api';

const Dashboard = () => {
  const [stats, setStats] = useState({ students: 0, departments: 0, courses: 0, faculty: 0 });

  useEffect(() => {
    getDashboardStats().then(res => setStats(res.data)).catch(console.error);
  }, []);

  return (
    <div>
      <div className="page-header">
        <h1>Dashboard Overview</h1>
      </div>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats.students}</div>
          <div className="stat-label">Total Students</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.departments}</div>
          <div className="stat-label">Departments</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.courses}</div>
          <div className="stat-label">Courses</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.faculty}</div>
          <div className="stat-label">Faculty</div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
