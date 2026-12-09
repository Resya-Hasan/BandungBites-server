const OrderService = require('./order.service');
const ApiResponse = require('../../utils/ApiResponse');
const { createOrderSchema, statusUpdateSchema } = require('./order.validation');

module.exports = class OrderController {
    static async createOrder(req, res, next) {
        try {
            const validatedData = createOrderSchema.parse(req.body);
            const { items, notes, type, tableNumber, deliveryAddress } = validatedData;
            const userId = req.user._id;
            const result = await OrderService.createOrder(items, notes, type, tableNumber, deliveryAddress, userId);

            res.status(201).json(
                new ApiResponse(201, 'Order created successfully', result)
            );
        } catch (err) {
            next(err);
        }
    }

    static async getAllOrdersMe(req, res, next) {
        try {
            const userId = req.user._id;
            const orders = await OrderService.getAllOrdersMe(userId);
            res.status(200).json(
                new ApiResponse(200, 'Orders retrieved successfully', orders)
            );
        } catch (err) {
            next(err);
        }
    }

    static async getAllOrders(req, res, next) {
        try {
            const orders = await OrderService.getAllOrders();
            res.status(200).json(
                new ApiResponse(200, 'Orders retrieved successfully', orders)
            );
        } catch (err) {
            next(err);
        }
    }

    static async getOrderById(req, res, next) {
        try {
            const orderId = req.params.id;
            const userId = req.user._id;
            const order = await OrderService.getOrderById(orderId, userId);

            res.status(200).json(
                new ApiResponse(200, 'Order retrieved successfully', order)
            );
        } catch(err) {
            next(err);
        }
    }

    static async updateStatus(req, res, next) {
        try {
            const orderId = req.params.id;
            const validatedData = statusUpdateSchema.parse(req.body);
            const { status } = validatedData;
            const updatedOrder = await OrderService.updateStatus(orderId, status);

            res.status(200).json(
                new ApiResponse(200, 'Order status updated successfully', updatedOrder)
            );
        } catch(err) {
            next(err);
        }
    }
}