
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/company')
.then(() => console.log('MongoDB Connected'))
.catch((err) => console.log(err));

// Employee Schema
const employeeSchema = new mongoose.Schema({
    name: String,
    age: Number,
    salary: Number
});

// Employee Model
const Employee = mongoose.model('Employee', employeeSchema);

// GET Route - Retrieve employees
app.get('/employees', async (req, res) => {
    const employees = await Employee.find();
    res.json(employees);
});

// POST Route - Add employee
app.post('/employees', async (req, res) => {
    const employee = await Employee.create(req.body);
    res.json(employee);
});

// Start server
app.listen(5000, () => {
    console.log('Server running on port 5000');
});
