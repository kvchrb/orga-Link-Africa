const express = require('express');
const clientsController = require('../controllers/clientsController');

const router = express.Router();
router.get('/', clientsController.getClients);

module.exports = router;