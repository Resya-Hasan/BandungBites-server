
const { Cart } = require('./cart.model');

const addToCart = async (userId, items) => {
    let cart = await Cart.findOne({ userId });

    if (!cart) {
        cart = new Cart({ userId, items });
        return await cart.save();
    }

    items.forEach(item => {
        const existingItem = cart.items.find(
            i => i.menuItemId.toString() === item.menuItemId.toString()
        );

        if (existingItem) {
            existingItem.quantity += item.quantity;
        } else {
            cart.items.push(item);
        }
    });

    return await cart.save();
};

module.exports = { addToCart };