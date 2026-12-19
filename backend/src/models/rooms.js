const db = require('../db');

exports.findAll = async ({ onlyAvailable = false } = {}) => {
  const where = onlyAvailable ? 'WHERE is_available = TRUE' : '';
  const [rows] = await db.query(`SELECT * FROM rooms ${where} ORDER BY room_number`);
  return rows;
};

exports.findById = async (id) => {
  const [rows] = await db.execute('SELECT * FROM rooms WHERE room_id = ?', [id]);
  return rows[0];
};

exports.create = async ({ room_number, room_type, capacity, is_available }) => {
  const [result] = await db.execute(
    'INSERT INTO rooms (room_number, room_type, capacity, is_available) VALUES (?, ?, ?, ?)',
    [room_number, room_type, capacity, is_available]
  );
  return result.insertId;
};

exports.update = async (id, { room_number, room_type, capacity, is_available }) => {
  await db.execute(
    'UPDATE rooms SET room_number = ?, room_type = ?, capacity = ?, is_available = ? WHERE room_id = ?',
    [room_number, room_type, capacity, is_available, id]
  );
};

exports.remove = async (id) => {
  const [result] = await db.execute('DELETE FROM rooms WHERE room_id = ?', [id]);
  return result.affectedRows > 0;
};
