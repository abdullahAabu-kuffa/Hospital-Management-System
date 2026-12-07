const db = require('../db');

const SELECT = `
  SELECT ra.*, r.room_number, p.name AS patient_name
  FROM room_assignments ra
  JOIN rooms r ON r.room_id = ra.room_id
  JOIN patients p ON p.patient_id = ra.patient_id`;

exports.findAll = async () => {
  const [rows] = await db.query(`${SELECT} ORDER BY ra.assigned_date, ra.assignment_id`);
  return rows;
};

exports.findById = async (id) => {
  const [rows] = await db.execute(`${SELECT} WHERE ra.assignment_id = ?`, [id]);
  return rows[0];
};

exports.create = async ({ room_id, patient_id, assigned_date, released_date }) => {
  const [result] = await db.execute(
    'INSERT INTO room_assignments (room_id, patient_id, assigned_date, released_date) VALUES (?, ?, ?, ?)',
    [room_id, patient_id, assigned_date, released_date]
  );
  return result.insertId;
};

exports.update = async (id, { room_id, patient_id, assigned_date, released_date }) => {
  await db.execute(
    `UPDATE room_assignments SET room_id = ?, patient_id = ?, assigned_date = ?, released_date = ?
     WHERE assignment_id = ?`,
    [room_id, patient_id, assigned_date, released_date ?? null, id]
  );
};

exports.remove = async (id) => {
  const [result] = await db.execute('DELETE FROM room_assignments WHERE assignment_id = ?', [id]);
  return result.affectedRows > 0;
};
