const express = require('express');
const router = express.Router();
const CartController = require('./cart.controller');
const authenticationMiddleware = require("../../middlewares/authentication")

router.use(authenticationMiddleware);

router.post('/', CartController.addToCart);
router.get('/', CartController.getCart);
router.delete('/:menuItemId', CartController.removeItem);
router.put('/:menuItemId', CartController.updateQuantity);

module.exports = router;