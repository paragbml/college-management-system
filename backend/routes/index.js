const express = require('express');
const router = express.Router();
const controllers = require('../controllers/index');

// Dashboard
router.get('/dashboard-stats', controllers.getDashboardStats);

// Departments
router.get('/departments', controllers.getDepartments);
router.post('/departments', controllers.addDepartment);

// Students
router.get('/students', controllers.getStudents);
router.get('/students/:id', controllers.getStudentById);
router.post('/students', controllers.addStudent);
router.put('/students/:id', controllers.updateStudent);
router.delete('/students/:id', controllers.deleteStudent);

// Faculty
router.get('/faculty', controllers.getFaculty);
router.post('/faculty', controllers.addFaculty);

// Courses
router.get('/courses', controllers.getCourses);
router.post('/courses', controllers.addCourse);

// Enrollments
router.get('/enrollments', controllers.getEnrollments);
router.post('/enrollments', controllers.addEnrollment);

// Attendance
router.get('/attendance', controllers.getAttendance);
router.post('/attendance', controllers.addAttendance);
router.get('/attendance/percentage/:studentId/:courseId', controllers.getAttendancePercentage);

// Marks
router.get('/marks', controllers.getMarks);
router.post('/marks', controllers.addMark);

// Audit Log
router.get('/audit-log', controllers.getAuditLog);

module.exports = router;
