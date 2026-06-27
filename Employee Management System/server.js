const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const dbConnect = require('./config/db');
const employeeRoutes = require('./routes/employeeRoutes')
const authRoutes = require('./routes/authRoutes');
const loginRoutes = require('./routes/loginRoutes');
const attendanceRoutes = require('./routes/attendanceRoutes');
dotenv.config();
dbConnect();
const app = express();
app.use(express.json());
app.use(cors());
app.use('/api/employee', employeeRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/login', loginRoutes);
app.use('/api/attendance', attendanceRoutes);
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Database is running on ${PORT}`)
})