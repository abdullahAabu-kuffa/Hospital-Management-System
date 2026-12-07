const express = require('express');
const db = require('../db');

const router = express.Router();

// GET /patients
router.get('/', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM patients');
  res.json(rows);
});

// GET /patients/:id
router.get('/:id', async (req, res) => {
  const [rows] = await db.execute('SELECT * FROM patients WHERE patient_id = ?', [req.params.id]);
  if (rows.length === 0) return res.status(404).json({ error: 'Patient not found' });
  res.json(rows[0]);
});

// POST /patients  (patient_id is not auto-increment, so it must be sent)
router.post('/', async (req, res) => {
  const { patient_id, name, gender, phone, address, blood_group, dob } = req.body ?? {};
  if (!Number.isInteger(patient_id) || !name) {
    return res.status(400).json({ error: 'patient_id (number) and name are required' });
  }

  try {
    await db.execute(
      `INSERT INTO patients (patient_id, name, gender, phone, address, blood_group, dob, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, CURDATE())`,
      [patient_id, name, gender ?? null, phone ?? null, address ?? null, blood_group ?? null, dob ?? null]
    );
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'patient_id or phone already exists' });
    }
    throw err;
  }

  res.status(201).json({ patient_id });
});

module.exports = router;
