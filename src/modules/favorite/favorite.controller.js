const FavoriteService = require("./favorite.service")
const ApiResponse = require("../../utils/ApiResponse")

module.exports = class FavoriteController {
    static async addFavorite(req, res, next) {
        try {
            const { menuId } = req.body;
            const userId = req.user._id;

            const result = await FavoriteService.addFavorite(userId, menuId);
            res.status(200).json(
                new ApiResponse(
                    200,
                    result.message,
                    {
                        result: result.isFavorite
                    }
                )
            );
        } catch (err) {
            next(err);
        }
    }
}