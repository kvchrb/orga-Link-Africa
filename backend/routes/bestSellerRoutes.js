const express = require('express');
const bestSellerController = require('../controllers/bestSellerController');

const router = express.Router();

router
  .route('/')
  .get(bestSellerController.getBestSellers);

module.exports = router;
