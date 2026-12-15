const CartService = require('./cart.service');
const ApiResponse = require('../../utils/apiResponse');
const { addToCartSchema } = require('./cart.validation');

module.exports = class CartController {
    static async addToCart(req, res, next) {
        try {
            const validateData = addToCartSchema.parse(req.body);
            const { userId } = req.user;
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
}