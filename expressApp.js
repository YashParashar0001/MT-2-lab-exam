import express from "express";

const app = express();
const PORT = 4000;

// Middleware to parse incoming JSON requests
app.use(express.json());

// Initial student records array (at least 3 students)
let students = [
  {
    id: 1,
    name: "Aarav Mehta",
    department: "CSE",
    city: "Delhi",
    marks: 78,
    attendance: 85
  },
  {
    id: 2,
    name: "Neha Singh",
    department: "IT",
    city: "Noida",
    marks: 91,
    attendance: 92
  },
  {
    id: 3,
    name: "Rohan Gupta",
    department: "CSE",
    city: "Gurugram",
    marks: 54,
    attendance: 60
  }
];

// ==========================================
// Q1. HTML Responses
// ==========================================

app.get("/", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html>
      <head><title>Department Portal</title></head>
      <body>
        <h1>Welcome to the Computer Science & Engineering Department</h1>
        <p>Student Record Management Application</p>
      </body>
    </html>
  `);
});

app.get("/about", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html>
      <head><title>About Department</title></head>
      <body>
        <h1>ABES Engineering College</h1>
        <p><strong>Office Timings:</strong> Monday to Friday, 9:00 AM – 5:00 PM</p>
      </body>
    </html>
  `);
});

// ==========================================
// Q2. JSON Responses
// ==========================================

// GET all students
app.get("/students", (req, res) => {
  res.status(200).json(students);
});

// GET total count of students (defined before /students/:id)
app.get("/students/count", (req, res) => {
  res.status(200).json({ total: students.length });
});

// GET single student by ID
app.get("/students/:id", (req, res) => {
  const studentId = Number(req.params.id);
  const student = students.find((s) => s.id === studentId);

  if (!student) {
    return res.status(404).json({ message: `Student with id ${studentId} not found` });
  }

  res.status(200).json(student);
});

// ==========================================
// Q3. Add, Update and Delete Students
// ==========================================

// POST add a new student
app.post("/students", (req, res) => {
  const { id, name, department, city, marks, attendance } = req.body;

  // Validate missing fields
  if (
    id === undefined ||
    !name ||
    !department ||
    !city ||
    marks === undefined ||
    attendance === undefined
  ) {
    return res.status(400).json({
      message: "All fields (id, name, department, city, marks, attendance) are required"
    });
  }

  // Validate marks is a number between 0 and 100
  if (typeof marks !== "number" || Number.isNaN(marks) || marks < 0 || marks > 100) {
    return res.status(400).json({
      message: "Marks must be a number between 0 and 100"
    });
  }

  // Check if ID already exists
  const existingStudent = students.find((s) => s.id === Number(id));
  if (existingStudent) {
    return res.status(409).json({
      message: `Student with id ${id} already exists`
    });
  }

  const newStudent = {
    id: Number(id),
    name,
    department,
    city,
    marks,
    attendance
  };

  students.push(newStudent);

  res.status(201).json({
    message: "Student added successfully",
    student: newStudent
  });
});

// PUT update student details without changing ID
app.put("/students/:id", (req, res) => {
  const studentId = Number(req.params.id);
  const index = students.findIndex((s) => s.id === studentId);

  if (index === -1) {
    return res.status(404).json({ message: `Student with id ${studentId} not found` });
  }

  const { name, department, city, marks, attendance } = req.body;

  if (marks !== undefined && (typeof marks !== "number" || Number.isNaN(marks) || marks < 0 || marks > 100)) {
    return res.status(400).json({ message: "Marks must be a number between 0 and 100" });
  }

  // Update fields while preserving original id
  students[index] = {
    ...students[index],
    ...(name !== undefined && { name }),
    ...(department !== undefined && { department }),
    ...(city !== undefined && { city }),
    ...(marks !== undefined && { marks }),
    ...(attendance !== undefined && { attendance }),
    id: studentId
  };

  res.status(200).json({
    message: "Student updated successfully",
    student: students[index]
  });
});

// DELETE a student by ID
app.delete("/students/:id", (req, res) => {
  const studentId = Number(req.params.id);
  const index = students.findIndex((s) => s.id === studentId);

  if (index === -1) {
    return res.status(404).json({ message: `Student with id ${studentId} not found` });
  }

  const deletedStudent = students.splice(index, 1)[0];

  res.status(200).json({
    message: "Student deleted successfully",
    student: deletedStudent
  });
});

// ==========================================
// Q4. Error Handling
// ==========================================

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Error-handling middleware (400 for invalid JSON, 500 for other server errors)
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }

  console.error(err.stack);
  res.status(500).json({ message: "Internal Server Error" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
