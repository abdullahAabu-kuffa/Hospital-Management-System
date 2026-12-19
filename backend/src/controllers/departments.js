const Department = require('../models/departments');
const sendDbError = require('../../utils/sendDbError');
const { updateHandler, removeHandler } = require('../../utils/crudHandlers');
const { isText } = require('../../utils/validators');

const notFound = 'Department not found';
const dbErrors = {
  ER_DUP_ENTRY: 'name already exists',
  ER_DATA_TOO_LONG: 'name is too long',
};

const validate = ({ name }) => {
  if (!isText(name)) return 'name (text) is required';
};

exports.list = async (req, res) => {
  res.json(await Department.findAll());
};

exports.getOne = async (req, res) => {
  const department = await Department.findById(req.params.id);
  if (!department) return res.status(404).json({ error: notFound });
  res.json(department);
};

exports.create = async (req, res) => {
  const data = req.body ?? {};
  const error = validate(data);
  if (error) return res.status(400).json({ error });

  try {
    const department_id = await Department.create(data);
    res.status(201).json({ department_id });
  } catch (err) {
    sendDbError(res, err, dbErrors);
  }
};

exports.update = updateHandler({ model: Department, fields: ['name'], validate, dbErrors, notFound });

exports.remove = removeHandler({ model: Department, notFound });
