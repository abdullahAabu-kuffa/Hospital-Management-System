const isText = (value) => typeof value === 'string' && value.trim() !== '';

const isOptionalText = (value) => value == null || typeof value === 'string';

const isDate = (value) => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);

module.exports = { isText, isOptionalText, isDate };
