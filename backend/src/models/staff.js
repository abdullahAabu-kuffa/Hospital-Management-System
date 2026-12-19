const db = require('../db');

const SELECT = `
  SELECT s.*, dp.name AS department_name
  FROM staff s
  JOIN departments dp ON dp.department_id = s.department_id`;

exports.findAll = async () => {
  const [rows] = await db.query(`${SELECT} ORDER BY s.staff_id`);
  return rows;
};

exports.findById = async (id) => {
  const [rows] = await db.execute(`${SELECT} WHERE s.staff_id = ?`, [id]);
  return rows[0];
};

exports.create = async ({ name, role, phone, email, department_id }) => {
  const [result] = await db.execute(
    'INSERT INTO staff (name, role, phone, email, department_id) VALUES (?, ?, ?, ?, ?)',
    [name, role, phone, email, department_id]
  );
  return result.insertId;
};

exports.update = async (id, { name, role, phone, email, department_id }) => {
  await db.execute(
    'UPDATE staff SET name = ?, role = ?, phone = ?, email = ?, department_id = ? WHERE staff_id = ?',
    [name, role, phone, email, department_id, id]
  );
};

exports.remove = async (id) => {
  const [result] = await db.execute('DELETE FROM staff WHERE staff_id = ?', [id]);
  return result.affectedRows > 0;
};
