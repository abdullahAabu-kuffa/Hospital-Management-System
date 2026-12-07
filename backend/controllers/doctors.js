const Doctor = require('../models/doctors');
const sendDbError = require('../utils/sendDbError');
const { isText } = require('../utils/validators');

exports.list = async (req, res) => {
  res.json(await Doctor.findAll());
};

exports.getOne = async (req, res) => {
  const doctor = await Doctor.findById(req.params.id);
  if (!doctor) return res.status(404).json({ error: 'Doctor not found' });
  res.json(doctor);
};

exports.create = async (req, res) => {
  const data = req.body ?? {};
  const { name, specialty, phone, email, department_id } = data;
  if (![name, specialty, phone, email].every(isText) || !Number.isInteger(department_id)) {
    return res.status(400).json({
      error: 'name, specialty, phone, email (text) and department_id (number) are required',
    });
  }

  try {
    const doctor_id = await Doctor.create(data);
    res.status(201).json({ doctor_id });
  } catch (err) {
    sendDbError(res, err, {
      ER_DUP_ENTRY: 'phone already exists',
      ER_NO_REFERENCED_ROW_2: 'department_id does not exist',
      ER_DATA_TOO_LONG: 'A value is too long',
    });
  }
};
