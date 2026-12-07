const Patient = require('../models/patients');
const sendDbError = require('../utils/sendDbError');

exports.list = async (req, res) => {
  res.json(await Patient.findAll());
};

exports.getOne = async (req, res) => {
  const patient = await Patient.findById(req.params.id);
  if (!patient) return res.status(404).json({ error: 'Patient not found' });
  res.json(patient);
};

exports.create = async (req, res) => {
  const data = req.body ?? {};
  if (!Number.isInteger(data.patient_id) || !data.name) {
    return res.status(400).json({ error: 'patient_id (number) and name are required' });
  }

  try {
    const patient_id = await Patient.create(data);
    res.status(201).json({ patient_id });
  } catch (err) {
    sendDbError(res, err, { ER_DUP_ENTRY: 'patient_id or phone already exists' });
  }
};
