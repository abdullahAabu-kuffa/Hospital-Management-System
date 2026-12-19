const express = require('express');
const controller = require('../controllers/roomAssignments');
const checkId = require('../../utils/checkId');

const router = express.Router();
router.param('id', checkId);

router.get('/', controller.list);
router.get('/:id', controller.getOne);
router.post('/', controller.create);
router.patch('/:id', controller.update);
router.delete('/:id', controller.remove);

module.exports = router;
