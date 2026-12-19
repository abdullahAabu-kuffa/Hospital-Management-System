const Appointment = require('../models/appointments');
const sendDbError = require('../../utils/sendDbError');
const { updateHandler, removeHandler } = require('../../utils/crudHandlers');
const { isDate, isOptionalText } = require('../../utils/validators');

const STATUSES = ['Scheduled', 'Completed', 'Cancelled'];

const notFound = 'Appointment not found';
const dbErrors = {
  ER_NO_REFERENCED_ROW_2: 'patient_id or doctor_id does not exist',
  ER_TRUNCATED_WRONG_VALUE: 'appointment_date is not a real date',
  ER_DATA_TOO_LONG: 'reason is too long',
};

const validate = ({ patient_id, doctor_id, appointment_date, reason, status }) => {
  if (!Number.isInteger(patient_id) || !Number.isInteger(doctor_id)) {
    return 'patient_id and doctor_id (numbers) are required';
  }
  if (!isDate(appointment_date)) return 'appointment_date is required as YYYY-MM-DD';
  if (!isOptionalText(reason)) return 'reason must be text';
  if (!STATUSES.includes(status)) return `status must be one of: ${STATUSES.join(', ')}`;
};

exports.list = async (req, res) => {
  res.json(await Appointment.findAll());
};

exports.getOne = async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) return res.status(404).json({ error: notFound });
  res.json(appointment);
};

exports.create = async (req, res) => {
  const data = { status: 'Scheduled', ...req.body };
  const error = validate(data);
  if (error) return res.status(400).json({ error });

  try {
    const appointment_id = await Appointment.create(data);
    res.status(201).json({ appointment_id });
  } catch (err) {
    sendDbError(res, err, dbErrors);
  }
};

exports.update = updateHandler({
  model: Appointment,
  fields: ['patient_id', 'doctor_id', 'appointment_date', 'reason', 'status'],
  validate,
  dbErrors,
  notFound,
});

exports.remove = removeHandler({ model: Appointment, notFound });
