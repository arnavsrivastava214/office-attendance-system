const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const employeeRoutes = require('./routes/employees');
const clockRecordRoutes = require('./routes/clockRecords');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/api/auth', authRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/clock-records', clockRecordRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Office Management System API' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
