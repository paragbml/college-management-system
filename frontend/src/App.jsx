import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, Users, Building2, GraduationCap, 
  BookOpen, UserCheck, ClipboardCheck, FileBarChart, History
} from 'lucide-react';

import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Departments from './pages/Departments';
import Faculty from './pages/Faculty';
import Courses from './pages/Courses';
import Enrollments from './pages/Enrollments';
import Attendance from './pages/Attendance';
import Marks from './pages/Marks';
import AuditLog from './pages/AuditLog';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-logo">CMS</div>
      <NavLink to="/" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}><LayoutDashboard size={20}/> Dashboard</NavLink>
      <NavLink to="/departments" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}><Building2 size={20}/> Departments</NavLink>
      <NavLink to="/faculty" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}><UserCheck size={20}/> Faculty</NavLink>
      <NavLink to="/courses" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}><BookOpen size={20}/> Courses</NavLink>
      <NavLink to="/students" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}><Users size={20}/> Students</NavLink>
      <NavLink to="/enrollments" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}><GraduationCap size={20}/> Enrollments</NavLink>
      <NavLink to="/attendance" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}><ClipboardCheck size={20}/> Attendance</NavLink>
      <NavLink to="/marks" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}><FileBarChart size={20}/> Marks</NavLink>
      <NavLink to="/audit-log" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}><History size={20}/> Audit Log</NavLink>
    </div>
  );
};

const App = () => {
  return (
    <Router basename="/college-management-system">
      <div className="app-container">
        <Sidebar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/students" element={<Students />} />
            <Route path="/departments" element={<Departments />} />
            <Route path="/faculty" element={<Faculty />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/enrollments" element={<Enrollments />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/marks" element={<Marks />} />
            <Route path="/audit-log" element={<AuditLog />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;
