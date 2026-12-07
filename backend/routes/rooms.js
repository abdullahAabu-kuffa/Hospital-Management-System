const express = require('express');
const controller = require('../controllers/rooms');

const router = express.Router();

router.get('/', controller.list); // also ?available=true
router.get('/:id', controller.getOne);
router.post('/', controller.create);

module.exports = router;
