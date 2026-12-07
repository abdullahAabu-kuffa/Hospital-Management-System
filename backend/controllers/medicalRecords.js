const MedicalRecord = require('../models/medicalRecords');
const sendDbError = require('../utils/sendDbError');
const { isDate, isOptionalText } = require('../utils/validators');

exports.list = async (req, res) => {
  res.json(await MedicalRecord.findAll());
};

exports.getOne = async (req, res) => {
  const record = await MedicalRecord.findById(req.params.id);
  if (!record) return res.status(404).json({ error: 'Medical record not found' });
  res.json(record);
};

exports.create = async (req, res) => {
  const data = req.body ?? {};
  const { patient_id, doctor_id, visit_date, diagnosis, treatment, prescription } = data;

  if (!Number.isInteger(patient_id) || !Number.isInteger(doctor_id)) {
    return res.status(400).json({ error: 'patient_id and doctor_id (numbers) are required' });
  }
  if (!isDate(visit_date)) {
    return res.status(400).json({ error: 'visit_date is required as YYYY-MM-DD' });
  }
  if (![diagnosis, treatment, prescription].every(isOptionalText)) {
    return res.status(400).json({ error: 'diagnosis, treatment and prescription must be text' });
  }

  try {
    const record_id = await MedicalRecord.create(data);
    res.status(201).json({ record_id });
  } catch (err) {
    sendDbError(res, err, {
      ER_NO_REFERENCED_ROW_2: 'patient_id or doctor_id does not exist',
      ER_TRUNCATED_WRONG_VALUE: 'visit_date is not a real date',
      ER_DATA_TOO_LONG: 'A value is too long',
    });
  }
};
