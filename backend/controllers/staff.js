const Staff = require('../models/staff');
const sendDbError = require('../utils/sendDbError');
const { isText } = require('../utils/validators');

exports.list = async (req, res) => {
  res.json(await Staff.findAll());
};

exports.getOne = async (req, res) => {
  const member = await Staff.findById(req.params.id);
  if (!member) return res.status(404).json({ error: 'Staff member not found' });
  res.json(member);
};

exports.create = async (req, res) => {
  const data = req.body ?? {};
  const { name, role, phone, email, department_id } = data;
  if (![name, role, phone, email].every(isText) || !Number.isInteger(department_id)) {
    return res.status(400).json({
      error: 'name, role, phone, email (text) and department_id (number) are required',
    });
  }

  try {
    const staff_id = await Staff.create(data);
    res.status(201).json({ staff_id });
  } catch (err) {
    sendDbError(res, err, {
      ER_DUP_ENTRY: 'phone already exists',
      ER_NO_REFERENCED_ROW_2: 'department_id does not exist',
      ER_DATA_TOO_LONG: 'A value is too long',
    });
  }
};
