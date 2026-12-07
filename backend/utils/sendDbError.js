// Turn an expected MySQL error into a clear response.
// `messages` maps a MySQL error code to the text to send.
// Any other error is re-thrown, so the error handler in app.js returns 500.
const CONFLICTS = ['ER_DUP_ENTRY', 'ER_ROW_IS_REFERENCED_2'];

module.exports = function sendDbError(res, err, messages) {
  const error = messages[err.code];
  if (!error) throw err;
  const status = CONFLICTS.includes(err.code) ? 409 : 400;
  res.status(status).json({ error });
};
