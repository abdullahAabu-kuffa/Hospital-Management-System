// Used with router.param: IDs must be digits only.
// Without this, MySQL would read "1abc" as 1.
module.exports = function checkId(req, res, next, id) {
  if (!/^\d+$/.test(id)) return res.status(404).json({ error: 'Not found' });
  next();
};
