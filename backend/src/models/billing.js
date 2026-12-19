const db = require('../db');

const SELECT = `
  SELECT b.*, p.name AS patient_name
  FROM billing b
  JOIN patients p ON p.patient_id = b.patient_id`;

exports.findAll = async () => {
  const [rows] = await db.query(`${SELECT} ORDER BY b.bill_date, b.bill_id`);
  return rows;
};

exports.findById = async (id) => {
  const [rows] = await db.execute(`${SELECT} WHERE b.bill_id = ?`, [id]);
  return rows[0];
};

exports.create = async ({ patient_id, total_amount, bill_date, payment_status }) => {
  const [result] = await db.execute(
    'INSERT INTO billing (patient_id, total_amount, bill_date, payment_status) VALUES (?, ?, ?, ?)',
    [patient_id, total_amount, bill_date, payment_status]
  );
  return result.insertId;
};

exports.update = async (id, { patient_id, total_amount, bill_date, payment_status }) => {
  await db.execute(
    'UPDATE billing SET patient_id = ?, total_amount = ?, bill_date = ?, payment_status = ? WHERE bill_id = ?',
    [patient_id, total_amount, bill_date, payment_status, id]
  );
};

exports.remove = async (id) => {
  const [result] = await db.execute('DELETE FROM billing WHERE bill_id = ?', [id]);
  return result.affectedRows > 0;
};
