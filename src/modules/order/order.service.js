const Order = require('./order.model');
const menuItemService = require('../menu/menu.service');
const generateOrderNumber = require('../../utils/generatorOrderNumber');
const ApiError = require('../../utils/ApiError');

const createOrder = async (items, notes, type, tableNumber, deliveryAddress, userId) => {
    const orderItems = await Promise.all(
        items.map(async (item) => {
            const menuItem = await menuItemService.getMenuItemById(item.menuItemId);

            if (!menuItem) {
                throw new ApiError(404, 'Menu item not found');
            }
        
            if (item.quantity <= 0) {
                throw new ApiError(400, 'Quantity must be greater than zero');
            }

            const subTotal = menuItem.price * item.quantity;

            return {
                menuItemId: menuItem._id,
                name_id: menuItem.name_id,
                name_en: menuItem.name_en,
                price: menuItem.price,
                quantity: item.quantity,
                notesItem: item.notesItem,
                subtotal: subTotal
            };
        })
    )

    const totalAmount = orderItems.reduce((total, item) => total + item.subtotal, 0);

    const orderNumber = generateOrderNumber();

    const order = await Order.create({ orderNumber, user: userId, type, items: orderItems, notes, tableNumber, deliveryAddress, totalAmount });
    return order;
}

const getAllOrdersMe = async (userId) => {
    const orders = await Order.find({ user: userId }).populate('user', 'name email').sort({ createdAt: -1 });

    if (!orders || orders.length === 0) {
        throw new ApiError(404, 'No orders found');
    }

    return orders;
}

const getAllOrders = async () => {
    const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });

    if (!orders || orders.length === 0) {
        throw new ApiError(404, 'No orders found');
    }

    return orders;
}

const getOrderById = async (orderId, userId) => {
    const order = await Order.findOne({ _id: orderId, user: userId }).populate('user', 'name email');
    if (!order) {
        throw new ApiError(404, 'Order not found');
    }
    return order;
}

const updateStatus = async (orderId, status) => {
    const order = await Order.findById(orderId);
    if (!order) {
        throw new ApiError(404, 'Order not found');
    }

    order.status = status;
    await order.save();
    return order;
}

module.exports = {
    createOrder,
    getAllOrdersMe,
    getAllOrders,
    getOrderById,
    updateStatus
}