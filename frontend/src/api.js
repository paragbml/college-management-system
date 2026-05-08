import axios from 'axios';

const API_URL = 'https://collegedb-api-parag.loca.lt/api';

// Add localtunnel bypass header to all requests
axios.defaults.headers.common['Bypass-Tunnel-Reminder'] = 'true';
axios.defaults.headers.common['User-Agent'] = 'college-management-app';

// Dashboard
export const getDashboardStats = () => axios.get(`${API_URL}/dashboard-stats`);

// Departments
export const getDepartments = () => axios.get(`${API_URL}/departments`);
export const addDepartment = (data) => axios.post(`${API_URL}/departments`, data);

// Students
export const getStudents = () => axios.get(`${API_URL}/students`);
export const addStudent = (data) => axios.post(`${API_URL}/students`, data);
export const deleteStudent = (id) => axios.delete(`${API_URL}/students/${id}`);

// Faculty
export const getFaculty = () => axios.get(`${API_URL}/faculty`);
export const addFaculty = (data) => axios.post(`${API_URL}/faculty`, data);

// Courses
export const getCourses = () => axios.get(`${API_URL}/courses`);
export const addCourse = (data) => axios.post(`${API_URL}/courses`, data);

// Enrollments
export const getEnrollments = () => axios.get(`${API_URL}/enrollments`);
export const addEnrollment = (data) => axios.post(`${API_URL}/enrollments`, data);

// Attendance
export const getAttendance = () => axios.get(`${API_URL}/attendance`);
export const addAttendance = (data) => axios.post(`${API_URL}/attendance`, data);
export const getAttendancePercentage = (studentId, courseId) => axios.get(`${API_URL}/attendance/percentage/${studentId}/${courseId}`);

// Marks
export const getMarks = () => axios.get(`${API_URL}/marks`);
export const addMark = (data) => axios.post(`${API_URL}/marks`, data);

// Audit Log
export const getAuditLog = () => axios.get(`${API_URL}/audit-log`);
