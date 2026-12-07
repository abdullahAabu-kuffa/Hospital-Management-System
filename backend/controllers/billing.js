const Bill = require('../models/billing');
const sendDbError = require('../utils/sendDbError');
const { isDate } = require('../utils/validators');

const STATUSES = ['Paid', 'Unpaid', 'Pending'];

exports.list = async (req, res) => {
  res.json(await Bill.findAll());
};

exports.getOne = async (req, res) => {
  const bill = await Bill.findById(req.params.id);
  if (!bill) return res.status(404).json({ error: 'Bill not found' });
  res.json(bill);
};

exports.create = async (req, res) => {
  const data = { payment_status: 'Pending', ...req.body };
  const { patient_id, total_amount, bill_date, payment_status } = data;

  if (!Number.isInteger(patient_id)) {
    return res.status(400).json({ error: 'patient_id (number) is required' });
  }
  if (!Number.isFinite(total_amount) || total_amount < 0) {
    return res.status(400).json({ error: 'total_amount (number, 0 or more) is required' });
  }
  if (!isDate(bill_date)) {
    return res.status(400).json({ error: 'bill_date is required as YYYY-MM-DD' });
  }
  if (!STATUSES.includes(payment_status)) {
    return res.status(400).json({ error: `payment_status must be one of: ${STATUSES.join(', ')}` });
  }

  try {
    const bill_id = await Bill.create(data);
    res.status(201).json({ bill_id });
  } catch (err) {
    sendDbError(res, err, {
      ER_NO_REFERENCED_ROW_2: 'patient_id does not exist',
      ER_TRUNCATED_WRONG_VALUE: 'bill_date is not a real date',
      ER_WARN_DATA_OUT_OF_RANGE: 'total_amount is too large',
    });
  }
};
