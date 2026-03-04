// routes/apiRoutes.js
const express = require('express');
const router = express.Router();
const scamController = require('../controllers/scamController');

// When a POST request hits /check-text, send it to the controller
router.post('/check-text', scamController.checkMessage);

module.exports = router;