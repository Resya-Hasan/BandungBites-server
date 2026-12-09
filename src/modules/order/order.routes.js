const express = require('express');
const router = express.Router();
const OrderController = require('./order.controller');
const authenticate = require('../../middlewares/authentication');
const AuthorizationMiddleware = require('../../middlewares/authorization');

router.use(authenticate);

router.post('/', OrderController.createOrder);
router.get('/me', OrderController.getAllOrdersMe);
router.get('/:id', OrderController.getOrderById);

router.use(AuthorizationMiddleware('admin'));

router.get('/', OrderController.getAllOrders);
router.patch('/:id/status', OrderController.updateStatus)

module.exports = router;