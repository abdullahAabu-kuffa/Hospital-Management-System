const RoomAssignment = require('../models/roomAssignments');
const sendDbError = require('../../utils/sendDbError');
const { updateHandler, removeHandler } = require('../../utils/crudHandlers');
const { isDate } = require('../../utils/validators');

const notFound = 'Room assignment not found';
const dbErrors = {
  ER_NO_REFERENCED_ROW_2: 'room_id or patient_id does not exist',
  ER_TRUNCATED_WRONG_VALUE: 'A date is not a real date',
};

const validate = ({ room_id, patient_id, assigned_date, released_date }) => {
  if (!Number.isInteger(room_id) || !Number.isInteger(patient_id)) {
    return 'room_id and patient_id (numbers) are required';
  }
  if (!isDate(assigned_date) || (released_date !== null && !isDate(released_date))) {
    return 'assigned_date (and released_date, if sent) must be YYYY-MM-DD';
  }
  if (released_date !== null && released_date < assigned_date) {
    return 'released_date cannot be before assigned_date';
  }
};

exports.list = async (req, res) => {
  res.json(await RoomAssignment.findAll());
};

exports.getOne = async (req, res) => {
  const assignment = await RoomAssignment.findById(req.params.id);
  if (!assignment) return res.status(404).json({ error: notFound });
  res.json(assignment);
};

// Note: create and update do not check room capacity or change rooms.is_available.
exports.create = async (req, res) => {
  const data = { released_date: null, ...req.body };
  const error = validate(data);
  if (error) return res.status(400).json({ error });

  try {
    const assignment_id = await RoomAssignment.create(data);
    res.status(201).json({ assignment_id });
  } catch (err) {
    sendDbError(res, err, dbErrors);
  }
};

exports.update = updateHandler({
  model: RoomAssignment,
  fields: ['room_id', 'patient_id', 'assigned_date', 'released_date'],
  validate,
  dbErrors,
  notFound,
});

exports.remove = removeHandler({ model: RoomAssignment, notFound });
