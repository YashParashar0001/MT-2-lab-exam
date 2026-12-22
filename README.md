# MT2-LABEXAM: Student Record Management Application

## Setup & Run Instructions

### Part A: Express.js REST API
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   node expressApp.js
   ```
3. Server runs at: `http://localhost:4000`

### Part B: MongoDB Queries
1. Start MongoDB service and open `mongosh` or MongoDB Compass.
2. Run the setup and queries in `students.mongodb.js` in order from Q5 to Q9.

## API Endpoints
- `GET /` - Welcome HTML page
- `GET /about` - College name and office timings HTML page
- `GET /students` - Retrieve all students
- `GET /students/count` - Get total number of students
- `GET /students/:id` - Get a student by ID
- `POST /students` - Add a new student
- `PUT /students/:id` - Update an existing student
- `DELETE /students/:id` - Delete a student
