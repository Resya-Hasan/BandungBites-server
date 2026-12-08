const Order = require('./order.model');
const menuItemService = require('../menu/menu.service');
const generateOrderNumber = require('../../utils/generatorOrderNumber');

const createOrder = async (items, notes, type, tableNumber, deliveryAddress, userId) => {
    const orderItems = await Promise.all(
        items.map(async (item) => {
            const menuItem = await menuItemService.getMenuItemById(item.menuItemId);

            if (!menuItem) {
                throw new Error('Menu item not found');
            }
        
            if (item.quantity <= 0) {
                throw new Error('Quantity must be greater than zero');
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

module.exports = {
    createOrder
}