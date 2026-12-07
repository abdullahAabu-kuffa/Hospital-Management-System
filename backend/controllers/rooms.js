const Room = require('../models/rooms');
const sendDbError = require('../utils/sendDbError');
const { isText } = require('../utils/validators');

exports.list = async (req, res) => {
  res.json(await Room.findAll({ onlyAvailable: req.query.available === 'true' }));
};

exports.getOne = async (req, res) => {
  const room = await Room.findById(req.params.id);
  if (!room) return res.status(404).json({ error: 'Room not found' });
  res.json(room);
};

exports.create = async (req, res) => {
  const data = { is_available: true, ...req.body };
  const { room_number, room_type, capacity, is_available } = data;

  if (!Number.isInteger(room_number) || !isText(room_type)) {
    return res.status(400).json({ error: 'room_number (number) and room_type (text) are required' });
  }
  if (!Number.isInteger(capacity) || capacity < 1) {
    return res.status(400).json({ error: 'capacity (number, 1 or more) is required' });
  }
  if (typeof is_available !== 'boolean') {
    return res.status(400).json({ error: 'is_available must be true or false' });
  }

  try {
    const room_id = await Room.create(data);
    res.status(201).json({ room_id });
  } catch (err) {
    sendDbError(res, err, {
      ER_DUP_ENTRY: 'room_number already exists',
      ER_DATA_TOO_LONG: 'room_type is too long',
      ER_WARN_DATA_OUT_OF_RANGE: 'A number is too large',
    });
  }
};
