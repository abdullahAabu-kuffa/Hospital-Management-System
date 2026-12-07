const Department = require('../models/departments');
const sendDbError = require('../utils/sendDbError');
const { isText } = require('../utils/validators');

exports.list = async (req, res) => {
  res.json(await Department.findAll());
};

exports.getOne = async (req, res) => {
  const department = await Department.findById(req.params.id);
  if (!department) return res.status(404).json({ error: 'Department not found' });
  res.json(department);
};

exports.create = async (req, res) => {
  const data = req.body ?? {};
  if (!isText(data.name)) {
    return res.status(400).json({ error: 'name (text) is required' });
  }

  try {
    const department_id = await Department.create(data);
    res.status(201).json({ department_id });
  } catch (err) {
    sendDbError(res, err, {
      ER_DUP_ENTRY: 'name already exists',
      ER_DATA_TOO_LONG: 'name is too long',
    });
  }
};
