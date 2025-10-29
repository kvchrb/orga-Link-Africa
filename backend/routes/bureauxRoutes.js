const express = require('express');
const bureauxController = require('../controllers/bureauxController');
const router = express.Router();

router
  .route('/')
  .get(bureauxController.getBureaux);

module.exports = router;