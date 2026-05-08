CREATE TABLE departments (
    department_id SERIAL PRIMARY KEY,
    department_name VARCHAR(100) UNIQUE NOT NULL
);

CREATE TABLE students (
    student_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20),
    dob DATE,
    department_id INT REFERENCES departments(department_id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE faculty (
    faculty_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    department_id INT REFERENCES departments(department_id)
);

CREATE TABLE courses (
    course_id SERIAL PRIMARY KEY,
    course_name VARCHAR(100) NOT NULL,
    course_code VARCHAR(20) UNIQUE NOT NULL,
    department_id INT REFERENCES departments(department_id),
    faculty_id INT REFERENCES faculty(faculty_id)
);

CREATE TABLE enrollments (
    enrollment_id SERIAL PRIMARY KEY,
    student_id INT REFERENCES students(student_id) ON DELETE CASCADE,
    course_id INT REFERENCES courses(course_id) ON DELETE CASCADE,
    enrollment_date DATE DEFAULT CURRENT_DATE,
    UNIQUE(student_id, course_id)
);

CREATE TABLE attendance (
    attendance_id SERIAL PRIMARY KEY,
    student_id INT REFERENCES students(student_id) ON DELETE CASCADE,
    course_id INT REFERENCES courses(course_id),
    attendance_date DATE DEFAULT CURRENT_DATE,
    status VARCHAR(10) CHECK(status IN ('Present', 'Absent'))
);

CREATE TABLE marks (
    mark_id SERIAL PRIMARY KEY,
    student_id INT REFERENCES students(student_id) ON DELETE CASCADE,
    course_id INT REFERENCES courses(course_id),
    marks_obtained INT CHECK(marks_obtained BETWEEN 0 AND 100),
    grade VARCHAR(2)
);

CREATE TABLE audit_log (
    log_id SERIAL PRIMARY KEY,
    table_name VARCHAR(50),
    action_type VARCHAR(50),
    description TEXT,
    action_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE OR REPLACE FUNCTION calculate_grade(marks INT) 
RETURNS VARCHAR AS $$
BEGIN
    IF marks >= 90 THEN RETURN 'A';
    ELSIF marks >= 75 THEN RETURN 'B';
    ELSIF marks >= 60 THEN RETURN 'C';
    ELSIF marks >= 40 THEN RETURN 'D';
    ELSE RETURN 'F';
    END IF;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION get_attendance_percentage(p_student_id INT, p_course_id INT)
RETURNS NUMERIC AS $$
DECLARE
    total_classes INT;
    attended_classes INT;
    percentage NUMERIC;
BEGIN
    SELECT COUNT(*) INTO total_classes FROM attendance WHERE student_id = p_student_id AND course_id = p_course_id;
    SELECT COUNT(*) INTO attended_classes FROM attendance WHERE student_id = p_student_id AND course_id = p_course_id AND status = 'Present';
    
    IF total_classes = 0 THEN
        RETURN 0;
    END IF;
    
    percentage := (attended_classes::NUMERIC / total_classes::NUMERIC) * 100;
    RETURN ROUND(percentage, 2);
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION get_student_count_by_department(dept_id INT)
RETURNS INT AS $$
DECLARE
    student_count INT;
BEGIN
    SELECT COUNT(*) INTO student_count FROM students WHERE department_id = dept_id;
    RETURN student_count;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION log_student_changes()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        INSERT INTO audit_log (table_name, action_type, description)
        VALUES ('students', 'INSERT', 'New student added: ' || NEW.name || ' (ID: ' || NEW.student_id || ')');
        RETURN NEW;
    ELSIF TG_OP = 'DELETE' THEN
        INSERT INTO audit_log (table_name, action_type, description)
        VALUES ('students', 'DELETE', 'Student deleted: ' || OLD.name || ' (ID: ' || OLD.student_id || ')');
        RETURN OLD;
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER after_student_insert
AFTER INSERT ON students
FOR EACH ROW
EXECUTE FUNCTION log_student_changes();

CREATE TRIGGER after_student_delete
AFTER DELETE ON students
FOR EACH ROW
EXECUTE FUNCTION log_student_changes();

CREATE OR REPLACE FUNCTION set_student_grade()
RETURNS TRIGGER AS $$
BEGIN
    NEW.grade := calculate_grade(NEW.marks_obtained);
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER before_marks_insert_update
BEFORE INSERT OR UPDATE ON marks
FOR EACH ROW
EXECUTE FUNCTION set_student_grade();

INSERT INTO departments (department_name) VALUES 
('Computer Engineering'),
('Mechanical Engineering'),
('Civil Engineering'),
('Electronics Engineering');

INSERT INTO faculty (name, email, department_id) VALUES 
('Dr. Alan Turing', 'alan@college.edu', 1),
('Dr. Nikola Tesla', 'nikola@college.edu', 4),
('Dr. Isambard Brunel', 'isambard@college.edu', 3);

INSERT INTO courses (course_name, course_code, department_id, faculty_id) VALUES 
('Database Management Systems', 'CS301', 1, 1),
('Operating Systems', 'CS302', 1, 1),
('Thermodynamics', 'ME201', 2, NULL),
('Circuit Theory', 'EE201', 4, 2);

INSERT INTO students (name, email, phone, dob, department_id) VALUES 
('John Doe', 'john.doe@student.edu', '1234567890', '2001-05-15', 1),
('Jane Smith', 'jane.smith@student.edu', '0987654321', '2002-08-20', 1),
('Alice Johnson', 'alice.j@student.edu', '1122334455', '2001-11-10', 4);

INSERT INTO enrollments (student_id, course_id) VALUES 
(1, 1),
(1, 2),
(2, 1),
(3, 4);

INSERT INTO attendance (student_id, course_id, status) VALUES 
(1, 1, 'Present'),
(1, 1, 'Present'),
(1, 1, 'Absent'),
(2, 1, 'Present'),
(3, 4, 'Present');

INSERT INTO marks (student_id, course_id, marks_obtained) VALUES 
(1, 1, 85),
(1, 2, 92),
(2, 1, 70),
(3, 4, 45);
