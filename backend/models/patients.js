const db = require('../db');

exports.findAll = async () => {
  const [rows] = await db.query('SELECT * FROM patients');
  return rows;
};

exports.findById = async (id) => {
  const [rows] = await db.execute('SELECT * FROM patients WHERE patient_id = ?', [id]);
  return rows[0];
};

exports.create = async ({ patient_id, name, gender, phone, address, blood_group, dob }) => {
  await db.execute(
    `INSERT INTO patients (patient_id, name, gender, phone, address, blood_group, dob, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, CURDATE())`,
    [patient_id, name, gender ?? null, phone ?? null, address ?? null, blood_group ?? null, dob ?? null]
  );
  return patient_id; // not auto-increment
};

exports.update = async (id, { name, gender, phone, address, blood_group, dob }) => {
  await db.execute(
    'UPDATE patients SET name = ?, gender = ?, phone = ?, address = ?, blood_group = ?, dob = ? WHERE patient_id = ?',
    [name, gender ?? null, phone ?? null, address ?? null, blood_group ?? null, dob ?? null, id]
  );
};

exports.remove = async (id) => {
  const [result] = await db.execute('DELETE FROM patients WHERE patient_id = ?', [id]);
  return result.affectedRows > 0;
};
