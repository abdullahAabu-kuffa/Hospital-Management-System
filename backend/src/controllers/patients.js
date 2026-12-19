const Patient = require('../models/patients');
const sendDbError = require('../../utils/sendDbError');
const { updateHandler, removeHandler } = require('../../utils/crudHandlers');
const { isText, isOptionalText, isDate } = require('../../utils/validators');

const notFound = 'Patient not found';
const dbErrors = {
  ER_DUP_ENTRY: 'patient_id or phone already exists',
  ER_CHECK_CONSTRAINT_VIOLATED: 'blood_group is not a valid blood group',
  ER_TRUNCATED_WRONG_VALUE: 'dob is not a real date',
  ER_DATA_TOO_LONG: 'A value is too long',
};

// Used by both create and update. Returns an error message, or nothing.
const validate = ({ name, gender, phone, address, blood_group, dob }) => {
  if (!isText(name)) return 'name (text) is required';
  if (![gender, phone, address, blood_group].every(isOptionalText)) {
    return 'gender, phone, address and blood_group must be text';
  }
  if (dob != null && !isDate(dob)) return 'dob must be YYYY-MM-DD';
};

exports.list = async (req, res) => {
  res.json(await Patient.findAll());
};

exports.getOne = async (req, res) => {
  const patient = await Patient.findById(req.params.id);
  if (!patient) return res.status(404).json({ error: notFound });
  res.json(patient);
};

exports.create = async (req, res) => {
  const data = req.body ?? {};
  if (!Number.isInteger(data.patient_id)) {
    return res.status(400).json({ error: 'patient_id (number) is required' });
  }
  const error = validate(data);
  if (error) return res.status(400).json({ error });

  try {
    const patient_id = await Patient.create(data);
    res.status(201).json({ patient_id });
  } catch (err) {
    sendDbError(res, err, dbErrors);
  }
};

exports.update = updateHandler({
  model: Patient,
  fields: ['name', 'gender', 'phone', 'address', 'blood_group', 'dob'],
  validate,
  dbErrors,
  notFound,
});

exports.remove = removeHandler({ model: Patient, notFound });
