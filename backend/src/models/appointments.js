const db = require('../db');

const SELECT = `
  SELECT a.*, p.name AS patient_name, d.name AS doctor_name
  FROM appointments a
  JOIN patients p ON p.patient_id = a.patient_id
  JOIN doctors d ON d.doctor_id = a.doctor_id`;

exports.findAll = async () => {
  const [rows] = await db.query(`${SELECT} ORDER BY a.appointment_date, a.appointment_id`);
  return rows;
};

exports.findById = async (id) => {
  const [rows] = await db.execute(`${SELECT} WHERE a.appointment_id = ?`, [id]);
  return rows[0];
};

exports.create = async ({ patient_id, doctor_id, appointment_date, reason, status }) => {
  const [result] = await db.execute(
    `INSERT INTO appointments (patient_id, doctor_id, appointment_date, reason, status)
     VALUES (?, ?, ?, ?, ?)`,
    [patient_id, doctor_id, appointment_date, reason ?? null, status]
  );
  return result.insertId;
};

exports.update = async (id, { patient_id, doctor_id, appointment_date, reason, status }) => {
  await db.execute(
    `UPDATE appointments SET patient_id = ?, doctor_id = ?, appointment_date = ?, reason = ?, status = ?
     WHERE appointment_id = ?`,
    [patient_id, doctor_id, appointment_date, reason ?? null, status, id]
  );
};

exports.remove = async (id) => {
  const [result] = await db.execute('DELETE FROM appointments WHERE appointment_id = ?', [id]);
  return result.affectedRows > 0;
};
