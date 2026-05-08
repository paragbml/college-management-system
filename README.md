# College Management System - DBMS Mini-Project

A complete full-stack Database Management System (DBMS) mini-project built for college and university demonstrations.

## Tech Stack
- **Frontend**: React.js, Vite, Axios, React Router, Custom Glassmorphism CSS
- **Backend**: Node.js, Express.js, PostgreSQL (pg library)
- **Database**: PostgreSQL
- **Database Tool**: pgAdmin 4

---

## Features
- **Student Management**: Add, view, delete students.
- **Department & Faculty**: Manage departments and assign faculty.
- **Course & Enrollments**: Add courses and enroll students.
- **Attendance**: Mark attendance and use **PostgreSQL Functions** to calculate attendance percentage.
- **Marks & Grading**: Add marks, where a **PostgreSQL Trigger** automatically calculates the grade based on marks.
- **Audit Log**: Uses a **PostgreSQL Trigger** to log every student addition and deletion automatically.

---

## 🚀 Setup Instructions

### 1. Database Setup (pgAdmin & PostgreSQL)

1. Open **pgAdmin 4** and connect to your local PostgreSQL server.
2. Right-click on **Databases** -> **Create** -> **Database...**
3. Name the database `college_management` and click **Save**.
4. Right-click on the newly created `college_management` database and select **Query Tool**.
5. Open the `database/college_management.sql` file from this project.
6. Copy all the contents of the file and paste it into the Query Tool in pgAdmin.
7. Click the **Execute/Refresh** button (or press F5) to run the script.
   *(This will create all tables, insert sample data, create functions, and set up triggers.)*

### 2. Backend Setup

1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd college-management-system/backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Check the `.env` file in the `backend` folder. By default, it connects using:
   ```env
   DB_USER=postgres
   DB_PASSWORD=postgres
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=college_management
   ```
   *(Update the password if your PostgreSQL password is different).*
4. Start the backend server:
   ```bash
   node server.js
   ```
   *The backend will start running on `http://localhost:5000`.*

### 3. Frontend Setup

1. Open a new terminal and navigate to the `frontend` folder:
   ```bash
   cd college-management-system/frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite React app:
   ```bash
   npm run dev
   ```
4. Open the URL provided in the terminal (usually `http://localhost:5173`) in your browser.

---

## 🧠 Explanation of Triggers & Functions (For Viva/Presentation)

### **Functions**
Functions in PostgreSQL are reusable blocks of code executed on the database server.
1. `calculate_grade(marks INT)`: Takes the marks as input and returns a grade (A, B, C, D, F).
2. `get_attendance_percentage(studentId, courseId)`: Calculates the percentage of classes attended by dividing `Present` count by total classes. We call this function from the frontend in the Attendance tab!
3. `get_student_count_by_department(deptId)`: Returns the number of students in a specific department.

### **Triggers**
Triggers automatically execute a function when a specific database event (INSERT, UPDATE, DELETE) occurs.
1. **Audit Log Trigger (`after_student_insert`, `after_student_delete`)**: 
   - Whenever you add a new student from the UI, the database trigger automatically inserts a record into the `audit_log` table.
   - If you delete a student, it also logs the deletion.
   - *Test it: Add/delete a student, then check the "Audit Log" tab in the frontend.*
2. **Grade Calculation Trigger (`before_marks_insert_update`)**:
   - Before a row is inserted into the `marks` table, this trigger intercepts the row, checks the `marks_obtained`, and calls the `calculate_grade` function to fill in the `grade` column automatically.
   - *Test it: Go to the "Marks" tab, enter marks (e.g., 85), and submit. The grade 'B' will be automatically inserted by the database.*

---

## 🎉 Testing with Sample Data
The provided SQL script automatically inserts sample data. When you load the frontend, you will immediately see:
- 3 Students, 4 Departments, 4 Courses, 3 Faculty members.
- Existing Enrollments and Attendance records.
- Pre-calculated marks and grades.

Enjoy demonstrating your DBMS Mini-Project!
