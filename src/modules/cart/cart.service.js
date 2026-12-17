
const Cart = require('./cart.model');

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

const getCartByUserId = async (userId) => {
    const cart = await Cart.findOne({ userId })
        .populate('items.menuItemId', 'name_id name_en price imageUrl');

    if (!cart) {
        return { items: [] };
    }

    return cart;
};

const removeItemFromCart = async (userId, menuItemId) => {
    const cart = await Cart.findOne({ userId });

    if (!cart) {
        throw new Error('Cart not found');
    }

    cart.items = cart.items.filter(
        item => item.menuItemId.toString() !== menuItemId.toString()
    );

    return await cart.save();
};

const updateItemQuantity = async (userId, menuItemId, quantity) => {
    const cart = await Cart.findOne({ userId });

    if (!cart) {
        throw new Error('Cart not found');
    }

    const item = cart.items.find(
        i => i.menuItemId.toString() === menuItemId.toString()
    );

    if (!item) {
        throw new Error('Item not found in cart');
    }

    item.quantity = quantity; // set, bukan increment

    return await cart.save();
};

module.exports = {
    addToCart,
    getCartByUserId,
    removeItemFromCart,
    updateItemQuantity
};