const Staff = require('../models/staff');
const sendDbError = require('../../utils/sendDbError');
const { updateHandler, removeHandler } = require('../../utils/crudHandlers');
const { isText } = require('../../utils/validators');

const notFound = 'Staff member not found';
const dbErrors = {
  ER_DUP_ENTRY: 'phone already exists',
  ER_NO_REFERENCED_ROW_2: 'department_id does not exist',
  ER_DATA_TOO_LONG: 'A value is too long',
};

const validate = ({ name, role, phone, email, department_id }) => {
  if (![name, role, phone, email].every(isText) || !Number.isInteger(department_id)) {
    return 'name, role, phone, email (text) and department_id (number) are required';
  }
};

exports.list = async (req, res) => {
  res.json(await Staff.findAll());
};

exports.getOne = async (req, res) => {
  const member = await Staff.findById(req.params.id);
  if (!member) return res.status(404).json({ error: notFound });
  res.json(member);
};

exports.create = async (req, res) => {
  const data = req.body ?? {};
  const error = validate(data);
  if (error) return res.status(400).json({ error });

  try {
    const staff_id = await Staff.create(data);
    res.status(201).json({ staff_id });
  } catch (err) {
    sendDbError(res, err, dbErrors);
  }
};

exports.update = updateHandler({
  model: Staff,
  fields: ['name', 'role', 'phone', 'email', 'department_id'],
  validate,
  dbErrors,
  notFound,
});

exports.remove = removeHandler({ model: Staff, notFound });
