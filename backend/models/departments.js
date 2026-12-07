const db = require('../db');

exports.findAll = async () => {
  const [rows] = await db.query('SELECT * FROM departments ORDER BY department_id');
  return rows;
};

exports.findById = async (id) => {
  const [rows] = await db.execute('SELECT * FROM departments WHERE department_id = ?', [id]);
  return rows[0];
};

exports.create = async ({ name }) => {
  const [result] = await db.execute('INSERT INTO departments (name) VALUES (?)', [name]);
  return result.insertId;
};
