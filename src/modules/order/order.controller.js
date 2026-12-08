const OrderService = require('./order.service');
const ApiResponse = require('../../utils/ApiResponse');

module.exports = class OrderController {
    static async createOrder(req, res, next) {
        try {
            const { items, notes, type, tableNumber, deliveryAddress } = req.body;
            const userId = req.user._id;
            const result = await OrderService.createOrder(items, notes, type, tableNumber, deliveryAddress, userId);

            res.status(201).json(
                new ApiResponse(201, 'Order created successfully', result)
            );
        } catch (err) {
            next(err);
        }
    }
}