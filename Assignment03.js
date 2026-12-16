const express = require("express");
const app = express();

app.use(express.json());

let students = [
    { id: 1, name: "Anirudh", branch: "CSE-DS" },
    { id: 2, name: "Anant", branch: "CSE-DS" },
];

// GET: Read all students
app.get("/students", (req, res) => {
    res.json(students);
});

// POST: Add a new student
app.post("/students", (req, res) => {
    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        branch: req.body.branch,
    };

    students.push(newStudent);
    res.status(201).json(newStudent);
});

// DELETE: Delete student by ID
app.delete("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const studentIndex = students.findIndex(
        student => student.id === id
    );

    if (studentIndex === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const deletedStudent = students.splice(studentIndex, 1);

    res.json({
        message: "Student deleted successfully",
        student: deletedStudent[0]
    });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
