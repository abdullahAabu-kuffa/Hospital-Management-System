const Room = require('../models/rooms');
const sendDbError = require('../../utils/sendDbError');
const { updateHandler, removeHandler } = require('../../utils/crudHandlers');
const { isText } = require('../../utils/validators');

const notFound = 'Room not found';
const dbErrors = {
  ER_DUP_ENTRY: 'room_number already exists',
  ER_DATA_TOO_LONG: 'room_type is too long',
  ER_WARN_DATA_OUT_OF_RANGE: 'A number is too large',
};

const validate = ({ room_number, room_type, capacity, is_available }) => {
  if (!Number.isInteger(room_number) || !isText(room_type)) {
    return 'room_number (number) and room_type (text) are required';
  }
  if (!Number.isInteger(capacity) || capacity < 1) return 'capacity (number, 1 or more) is required';
  if (typeof is_available !== 'boolean') return 'is_available must be true or false';
};

exports.list = async (req, res) => {
  res.json(await Room.findAll({ onlyAvailable: req.query.available === 'true' }));
};

exports.getOne = async (req, res) => {
  const room = await Room.findById(req.params.id);
  if (!room) return res.status(404).json({ error: notFound });
  res.json(room);
};

exports.create = async (req, res) => {
  const data = { is_available: true, ...req.body };
  const error = validate(data);
  if (error) return res.status(400).json({ error });

  try {
    const room_id = await Room.create(data);
    res.status(201).json({ room_id });
  } catch (err) {
    sendDbError(res, err, dbErrors);
  }
};

exports.update = updateHandler({
  model: Room,
  fields: ['room_number', 'room_type', 'capacity', 'is_available'],
  validate,
  dbErrors,
  notFound,
  // MySQL returns BOOLEAN as 1 or 0.
  fromRow: (row) => ({ ...row, is_available: Boolean(row.is_available) }),
});

exports.remove = removeHandler({ model: Room, notFound });
