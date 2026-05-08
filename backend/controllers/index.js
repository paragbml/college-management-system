const pool = require('../db');

// --- Dashboard ---
exports.getDashboardStats = async (req, res) => {
    try {
        const students = await pool.query('SELECT COUNT(*) FROM students');
        const departments = await pool.query('SELECT COUNT(*) FROM departments');
        const courses = await pool.query('SELECT COUNT(*) FROM courses');
        const faculty = await pool.query('SELECT COUNT(*) FROM faculty');
        res.json({
            students: parseInt(students.rows[0].count),
            departments: parseInt(departments.rows[0].count),
            courses: parseInt(courses.rows[0].count),
            faculty: parseInt(faculty.rows[0].count),
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// --- Departments ---
exports.getDepartments = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM departments ORDER BY department_id');
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.addDepartment = async (req, res) => {
    try {
        const { department_name } = req.body;
        const result = await pool.query(
            'INSERT INTO departments (department_name) VALUES ($1) RETURNING *',
            [department_name]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// --- Students ---
exports.getStudents = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT s.*, d.department_name 
            FROM students s
            LEFT JOIN departments d ON s.department_id = d.department_id
            ORDER BY s.student_id
        `);
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getStudentById = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM students WHERE student_id = $1', [id]);
        if (result.rows.length === 0) return res.status(404).json({ message: 'Student not found' });
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.addStudent = async (req, res) => {
    try {
        const { name, email, phone, dob, department_id } = req.body;
        const result = await pool.query(
            'INSERT INTO students (name, email, phone, dob, department_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [name, email, phone, dob, department_id]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.updateStudent = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, phone, dob, department_id } = req.body;
        const result = await pool.query(
            'UPDATE students SET name = $1, email = $2, phone = $3, dob = $4, department_id = $5 WHERE student_id = $6 RETURNING *',
            [name, email, phone, dob, department_id, id]
        );
        if (result.rows.length === 0) return res.status(404).json({ message: 'Student not found' });
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.deleteStudent = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('DELETE FROM students WHERE student_id = $1 RETURNING *', [id]);
        if (result.rows.length === 0) return res.status(404).json({ message: 'Student not found' });
        res.json({ message: 'Student deleted successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// --- Faculty ---
exports.getFaculty = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT f.*, d.department_name 
            FROM faculty f
            LEFT JOIN departments d ON f.department_id = d.department_id
            ORDER BY f.faculty_id
        `);
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.addFaculty = async (req, res) => {
    try {
        const { name, email, department_id } = req.body;
        const result = await pool.query(
            'INSERT INTO faculty (name, email, department_id) VALUES ($1, $2, $3) RETURNING *',
            [name, email, department_id]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// --- Courses ---
exports.getCourses = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT c.*, d.department_name, f.name as faculty_name 
            FROM courses c
            LEFT JOIN departments d ON c.department_id = d.department_id
            LEFT JOIN faculty f ON c.faculty_id = f.faculty_id
            ORDER BY c.course_id
        `);
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.addCourse = async (req, res) => {
    try {
        const { course_name, course_code, department_id, faculty_id } = req.body;
        const result = await pool.query(
            'INSERT INTO courses (course_name, course_code, department_id, faculty_id) VALUES ($1, $2, $3, $4) RETURNING *',
            [course_name, course_code, department_id, faculty_id]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// --- Enrollments ---
exports.getEnrollments = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT e.*, s.name as student_name, c.course_name 
            FROM enrollments e
            JOIN students s ON e.student_id = s.student_id
            JOIN courses c ON e.course_id = c.course_id
            ORDER BY e.enrollment_date DESC
        `);
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.addEnrollment = async (req, res) => {
    try {
        const { student_id, course_id } = req.body;
        const result = await pool.query(
            'INSERT INTO enrollments (student_id, course_id) VALUES ($1, $2) RETURNING *',
            [student_id, course_id]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// --- Attendance ---
exports.getAttendance = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT a.*, s.name as student_name, c.course_name 
            FROM attendance a
            JOIN students s ON a.student_id = s.student_id
            JOIN courses c ON a.course_id = c.course_id
            ORDER BY a.attendance_date DESC
        `);
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.addAttendance = async (req, res) => {
    try {
        const { student_id, course_id, status } = req.body;
        const result = await pool.query(
            'INSERT INTO attendance (student_id, course_id, status) VALUES ($1, $2, $3) RETURNING *',
            [student_id, course_id, status]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getAttendancePercentage = async (req, res) => {
    try {
        const { studentId, courseId } = req.params;
        const result = await pool.query(
            'SELECT get_attendance_percentage($1, $2) AS percentage',
            [studentId, courseId]
        );
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// --- Marks ---
exports.getMarks = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT m.*, s.name as student_name, c.course_name 
            FROM marks m
            JOIN students s ON m.student_id = s.student_id
            JOIN courses c ON m.course_id = c.course_id
            ORDER BY m.mark_id DESC
        `);
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.addMark = async (req, res) => {
    try {
        const { student_id, course_id, marks_obtained } = req.body;
        // Grade will be auto-calculated by trigger
        const result = await pool.query(
            'INSERT INTO marks (student_id, course_id, marks_obtained) VALUES ($1, $2, $3) RETURNING *',
            [student_id, course_id, marks_obtained]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// --- Audit Log ---
exports.getAuditLog = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM audit_log ORDER BY action_time DESC');
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
