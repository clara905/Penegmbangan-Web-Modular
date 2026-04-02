const express = require('express');
const router = express.Router();
const { getWarnets } = require('../controllers/warnetController');

router.get('/warnets', getWarnets);

module.exports = router; 