const MedicalRecord = require('../models/medicalRecords');
const sendDbError = require('../../utils/sendDbError');
const { updateHandler, removeHandler } = require('../../utils/crudHandlers');
const { isDate, isOptionalText } = require('../../utils/validators');

const notFound = 'Medical record not found';
const dbErrors = {
  ER_NO_REFERENCED_ROW_2: 'patient_id or doctor_id does not exist',
  ER_TRUNCATED_WRONG_VALUE: 'visit_date is not a real date',
  ER_DATA_TOO_LONG: 'A value is too long',
};

const validate = ({ patient_id, doctor_id, visit_date, diagnosis, treatment, prescription }) => {
  if (!Number.isInteger(patient_id) || !Number.isInteger(doctor_id)) {
    return 'patient_id and doctor_id (numbers) are required';
  }
  if (!isDate(visit_date)) return 'visit_date is required as YYYY-MM-DD';
  if (![diagnosis, treatment, prescription].every(isOptionalText)) {
    return 'diagnosis, treatment and prescription must be text';
  }
};

exports.list = async (req, res) => {
  res.json(await MedicalRecord.findAll());
};

exports.getOne = async (req, res) => {
  const record = await MedicalRecord.findById(req.params.id);
  if (!record) return res.status(404).json({ error: notFound });
  res.json(record);
};

exports.create = async (req, res) => {
  const data = req.body ?? {};
  const error = validate(data);
  if (error) return res.status(400).json({ error });

  try {
    const record_id = await MedicalRecord.create(data);
    res.status(201).json({ record_id });
  } catch (err) {
    sendDbError(res, err, dbErrors);
  }
};

exports.update = updateHandler({
  model: MedicalRecord,
  fields: ['patient_id', 'doctor_id', 'visit_date', 'diagnosis', 'treatment', 'prescription'],
  validate,
  dbErrors,
  notFound,
});

exports.remove = removeHandler({ model: MedicalRecord, notFound });
