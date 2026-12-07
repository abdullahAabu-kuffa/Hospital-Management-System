const express = require('express');
const patients = require('./routes/patients');

const app = express();
app.use(express.json());

app.use('/patients', patients);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.status ? err.message : 'Server error' });
});

// 127.0.0.1 = only this computer. Add authentication before exposing the API.
const port = process.env.PORT || 3000;
app.listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`));
