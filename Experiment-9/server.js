
const express = require('express');
const mongoose = require('mongoose');

const app = express();

// Middleware
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log(err));

// Student Schema
const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    course: {
        type: String,
        required: true
    }
});

// Student Model
const Student = mongoose.model('Student', studentSchema);


// 1. POST - Add Student
app.post('/students', async (req, res) => {
    try {
        const student = new Student(req.body);
        const savedStudent = await student.save();

        res.status(201).json({
            message: 'Student added successfully',
            student: savedStudent
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});


// 2. GET - Retrieve All Students
app.get('/students', async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json(students);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// 3. PUT - Update Student By ID
app.put('/students/:id', async (req, res) => {
    try {
        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedStudent) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student updated successfully',
            student: updatedStudent
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});


// 4. DELETE - Delete Student By ID
app.delete('/students/:id', async (req, res) => {
    try {
        const deletedStudent = await Student.findByIdAndDelete(
            req.params.id
        );

        if (!deletedStudent) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student deleted successfully'
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});


// Start Server
app.listen(3000, () => {
    console.log('Server running on port 3000');
});
