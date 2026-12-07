const sendDbError = require('./sendDbError');

// Keep only the listed fields, so a request cannot change IDs or other columns.
const pick = (object, fields) =>
  Object.fromEntries(fields.filter((f) => Object.hasOwn(object, f)).map((f) => [f, object[f]]));

// PATCH /:id  - change only the fields that were sent.
// `validate` returns an error message, or nothing if the data is fine.
// `fromRow` converts database values back to the types `validate` expects.
exports.updateHandler = ({ model, fields, validate, dbErrors, notFound, fromRow = (row) => row }) =>
  async (req, res) => {
    const changes = pick(req.body ?? {}, fields);
    if (Object.keys(changes).length === 0) {
      return res.status(400).json({ error: `Send at least one of: ${fields.join(', ')}` });
    }

    const existing = await model.findById(req.params.id);
    if (!existing) return res.status(404).json({ error: notFound });

    const data = { ...pick(fromRow(existing), fields), ...changes };
    const error = validate(data);
    if (error) return res.status(400).json({ error });

    try {
      await model.update(req.params.id, data);
      res.json(await model.findById(req.params.id));
    } catch (err) {
      sendDbError(res, err, dbErrors);
    }
  };

// DELETE /:id
exports.removeHandler = ({ model, notFound }) =>
  async (req, res) => {
    try {
      const removed = await model.remove(req.params.id);
      if (!removed) return res.status(404).json({ error: notFound });
      res.status(204).end();
    } catch (err) {
      sendDbError(res, err, {
        ER_ROW_IS_REFERENCED_2: 'Cannot delete: other records still link to this one',
      });
    }
  };
