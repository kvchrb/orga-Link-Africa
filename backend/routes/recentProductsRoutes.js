const express = require('express');
const recentProductsController = require('../controllers/recentProductsController');

const router = express.Router();

router.get('/', recentProductsController.getRecentProducts);

module.exports = router;