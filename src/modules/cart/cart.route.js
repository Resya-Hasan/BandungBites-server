const express = require('express');
const router = express.Router();
const CartController = require('./cart.controller');
const { authenticate } = require('../../middlewares/authenticate');

router.use(authenticate);

router.post('/', authenticate, CartController.addToCart);

module.exports = router;