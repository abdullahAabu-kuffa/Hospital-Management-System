const Doctor = require('../models/doctors');
const sendDbError = require('../../utils/sendDbError');
const { updateHandler, removeHandler } = require('../../utils/crudHandlers');
const { isText } = require('../../utils/validators');

const notFound = 'Doctor not found';
const dbErrors = {
  ER_DUP_ENTRY: 'phone already exists',
  ER_NO_REFERENCED_ROW_2: 'department_id does not exist',
  ER_DATA_TOO_LONG: 'A value is too long',
};

const validate = ({ name, specialty, phone, email, department_id }) => {
  if (![name, specialty, phone, email].every(isText) || !Number.isInteger(department_id)) {
    return 'name, specialty, phone, email (text) and department_id (number) are required';
  }
};

exports.list = async (req, res) => {
  res.json(await Doctor.findAll());
};

exports.getOne = async (req, res) => {
  const doctor = await Doctor.findById(req.params.id);
  if (!doctor) return res.status(404).json({ error: notFound });
  res.json(doctor);
};

exports.create = async (req, res) => {
  const data = req.body ?? {};
  const error = validate(data);
  if (error) return res.status(400).json({ error });

  try {
    const doctor_id = await Doctor.create(data);
    res.status(201).json({ doctor_id });
  } catch (err) {
    sendDbError(res, err, dbErrors);
  }
};

exports.update = updateHandler({
  model: Doctor,
  fields: ['name', 'specialty', 'phone', 'email', 'department_id'],
  validate,
  dbErrors,
  notFound,
});

exports.remove = removeHandler({ model: Doctor, notFound });
