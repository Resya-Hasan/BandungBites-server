const express = require('express');
const router = express.Router();
const OrderController = require('./order.controller');
const authenticate = require('../../middlewares/authentication');

router.use(authenticate);

router.post('/', OrderController.createOrder);

module.exports = router;