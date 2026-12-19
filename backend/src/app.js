const express = require('express');

const app = express();
app.use(express.json());

app.use('/patients', require('./routes/patients'));
app.use('/doctors', require('./routes/doctors'));
app.use('/appointments', require('./routes/appointments'));
app.use('/billing', require('./routes/billing'));
app.use('/rooms', require('./routes/rooms'));
app.use('/departments', require('./routes/departments'));
app.use('/staff', require('./routes/staff'));
app.use('/medical-records', require('./routes/medicalRecords'));
app.use('/room-assignments', require('./routes/roomAssignments'));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.status ? err.message : 'Server error' });
});

module.exports = app;
