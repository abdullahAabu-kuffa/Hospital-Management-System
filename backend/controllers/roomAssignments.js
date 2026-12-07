const RoomAssignment = require('../models/roomAssignments');
const sendDbError = require('../utils/sendDbError');
const { isDate } = require('../utils/validators');

exports.list = async (req, res) => {
  res.json(await RoomAssignment.findAll());
};

exports.getOne = async (req, res) => {
  const assignment = await RoomAssignment.findById(req.params.id);
  if (!assignment) return res.status(404).json({ error: 'Room assignment not found' });
  res.json(assignment);
};

// Note: does not check room capacity or change rooms.is_available.
exports.create = async (req, res) => {
  const data = { released_date: null, ...req.body };
  const { room_id, patient_id, assigned_date, released_date } = data;

  if (!Number.isInteger(room_id) || !Number.isInteger(patient_id)) {
    return res.status(400).json({ error: 'room_id and patient_id (numbers) are required' });
  }
  if (!isDate(assigned_date) || (released_date !== null && !isDate(released_date))) {
    return res.status(400).json({ error: 'assigned_date (and released_date, if sent) must be YYYY-MM-DD' });
  }
  if (released_date !== null && released_date < assigned_date) {
    return res.status(400).json({ error: 'released_date cannot be before assigned_date' });
  }

  try {
    const assignment_id = await RoomAssignment.create(data);
    res.status(201).json({ assignment_id });
  } catch (err) {
    sendDbError(res, err, {
      ER_NO_REFERENCED_ROW_2: 'room_id or patient_id does not exist',
      ER_TRUNCATED_WRONG_VALUE: 'A date is not a real date',
    });
  }
};
