const db = require('../db');

const SELECT = `
  SELECT d.*, dp.name AS department_name
  FROM doctors d
  JOIN departments dp ON dp.department_id = d.department_id`;

exports.findAll = async () => {
  const [rows] = await db.query(`${SELECT} ORDER BY d.doctor_id`);
  return rows;
};

exports.findById = async (id) => {
  const [rows] = await db.execute(`${SELECT} WHERE d.doctor_id = ?`, [id]);
  return rows[0];
};

exports.create = async ({ name, specialty, phone, email, department_id }) => {
  const [result] = await db.execute(
    'INSERT INTO doctors (name, specialty, phone, email, department_id) VALUES (?, ?, ?, ?, ?)',
    [name, specialty, phone, email, department_id]
  );
  return result.insertId;
};

exports.update = async (id, { name, specialty, phone, email, department_id }) => {
  await db.execute(
    'UPDATE doctors SET name = ?, specialty = ?, phone = ?, email = ?, department_id = ? WHERE doctor_id = ?',
    [name, specialty, phone, email, department_id, id]
  );
};

exports.remove = async (id) => {
  const [result] = await db.execute('DELETE FROM doctors WHERE doctor_id = ?', [id]);
  return result.affectedRows > 0;
};
