// Turn an expected MySQL error into a clear response.
// `messages` maps a MySQL error code to the text to send.
// Any other error is re-thrown, so the error handler in app.js returns 500.
module.exports = function sendDbError(res, err, messages) {
  const error = messages[err.code];
  if (!error) throw err;
  const status = err.code === 'ER_DUP_ENTRY' ? 409 : 400;
  res.status(status).json({ error });
};
