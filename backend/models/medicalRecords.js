const db = require('../db');

const SELECT = `
  SELECT m.*, p.name AS patient_name, d.name AS doctor_name
  FROM medical_records m
  JOIN patients p ON p.patient_id = m.patient_id
  JOIN doctors d ON d.doctor_id = m.doctor_id`;

exports.findAll = async () => {
  const [rows] = await db.query(`${SELECT} ORDER BY m.visit_date, m.record_id`);
  return rows;
};

exports.findById = async (id) => {
  const [rows] = await db.execute(`${SELECT} WHERE m.record_id = ?`, [id]);
  return rows[0];
};

exports.create = async ({ patient_id, doctor_id, visit_date, diagnosis, treatment, prescription }) => {
  const [result] = await db.execute(
    `INSERT INTO medical_records (patient_id, doctor_id, visit_date, diagnosis, treatment, prescription)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [patient_id, doctor_id, visit_date, diagnosis ?? null, treatment ?? null, prescription ?? null]
  );
  return result.insertId;
};

exports.update = async (id, { patient_id, doctor_id, visit_date, diagnosis, treatment, prescription }) => {
  await db.execute(
    `UPDATE medical_records
     SET patient_id = ?, doctor_id = ?, visit_date = ?, diagnosis = ?, treatment = ?, prescription = ?
     WHERE record_id = ?`,
    [patient_id, doctor_id, visit_date, diagnosis ?? null, treatment ?? null, prescription ?? null, id]
  );
};

exports.remove = async (id) => {
  const [result] = await db.execute('DELETE FROM medical_records WHERE record_id = ?', [id]);
  return result.affectedRows > 0;
};
