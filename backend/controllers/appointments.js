const Appointment = require('../models/appointments');
const sendDbError = require('../utils/sendDbError');
const { isDate, isOptionalText } = require('../utils/validators');

const STATUSES = ['Scheduled', 'Completed', 'Cancelled'];

exports.list = async (req, res) => {
  res.json(await Appointment.findAll());
};

exports.getOne = async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) return res.status(404).json({ error: 'Appointment not found' });
  res.json(appointment);
};

exports.create = async (req, res) => {
  const data = { status: 'Scheduled', ...req.body };
  const { patient_id, doctor_id, appointment_date, reason, status } = data;

  if (!Number.isInteger(patient_id) || !Number.isInteger(doctor_id)) {
    return res.status(400).json({ error: 'patient_id and doctor_id (numbers) are required' });
  }
  if (!isDate(appointment_date)) {
    return res.status(400).json({ error: 'appointment_date is required as YYYY-MM-DD' });
  }
  if (!isOptionalText(reason)) {
    return res.status(400).json({ error: 'reason must be text' });
  }
  if (!STATUSES.includes(status)) {
    return res.status(400).json({ error: `status must be one of: ${STATUSES.join(', ')}` });
  }

  try {
    const appointment_id = await Appointment.create(data);
    res.status(201).json({ appointment_id });
  } catch (err) {
    sendDbError(res, err, {
      ER_NO_REFERENCED_ROW_2: 'patient_id or doctor_id does not exist',
      ER_TRUNCATED_WRONG_VALUE: 'appointment_date is not a real date',
      ER_DATA_TOO_LONG: 'reason is too long',
    });
  }
};
