const express = require("express");

const app = express();

app.use(express.json());

let students = [];
//1. POST - Create a new student

app.post("/students", (req, res) => {
    const student = req.body;

    students.push(student);

    res.status(201).json({
        message: "Student added successfully",
        student: student
    });
});
// 2. GET - Read all students
app.get('/students', (req, res) => {
    res.json(students);
});

// 3. PUT - Update a student by ID
app.put('/students/:id', (req, res) => {
    const id = Number(req.params.id);

    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students[index] = req.body;

    res.json({
        message: "Student updated successfully",
        student: students[index]
    });
});

// 4. DELETE - Delete a student by ID
app.delete('/students/:id', (req, res) => {
    const id = Number(req.params.id);

    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const deletedStudent = students.splice(index, 1);

    res.json({
        message: "Student deleted successfully",
        student: deletedStudent[0]
    });
});
app.listen(5003, () => {
    console.log("Server running on port 5003");
    console.log("API URL: http://localhost:5003/students");
});
