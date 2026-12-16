const CartService = require('./cart.service');
const ApiResponse = require('../../utils/ApiResponse');
const { addToCartSchema } = require('./cart.validation');

module.exports = class CartController {
    static async addToCart(req, res, next) {
        try {
            const validateData = addToCartSchema.parse(req.body);
            const userId = req.user._id;
            const { items } = validateData;
            const cart = await CartService.addToCart(userId, items);
            res.status(200).json(
                new ApiResponse(
                    200,
                    'Items added to cart successfully',
                    cart
                ));
        } catch (err) {
            next(err)
        }
    }


    static async getCart(req, res, next) {
        try {
            const userId = req.user._id;
            const cart = await CartService.getCartByUserId(userId);

            if (cart.items.length === 0) {
                return res.status(200).json(
                    new ApiResponse(
                        200,
                        'Cart is empty',
                        cart
                    )
                );
            }

            return res.status(200).json(
                new ApiResponse(
                    200,
                    'Cart retrieved successfully',
                    cart
                )
            );
        } catch (err) {
            next(err);
        }
    }


    static async removeItem(req, res, next) {
        try {
            const userId = req.user._id;
            const { menuItemId } = req.params;
            const cart = await CartService.removeItemFromCart(userId, menuItemId);
            res.status(200).json(
                new ApiResponse(
                    200,
                    'Item removed from cart successfully',
                    cart
                ));
        } catch (err) {
            next(err)
        }
    }
}