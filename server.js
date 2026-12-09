
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());


mongoose.connect('mongodb://127.0.0.1:27017/myDatabases')
.then(() => console.log('MongoDB Connected'))
.catch((err) => console.log(err));


const employeeSchema = new mongoose.Schema({
    name: String,
    age: Number,
    salary: Number
});


const Employee = mongoose.model('Employees', employeeSchema);


app.get('/employees', async (req, res) => {
    const employees = await Employee.find();
    res.json(employees);
});

app.post('/employees', async (req, res) => {
    const employee = await Employee.create(req.body);
    res.json(employee);
});


app.listen(5000, () => {
    console.log('Server running on port 5000');
});
//hello 1st commit in this 

// heelo 2nd no.
