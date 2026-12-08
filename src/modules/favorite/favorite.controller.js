const FavoriteService = require("./favorite.service")
const ApiResponse = require("../../utils/ApiResponse")

module.exports = class FavoriteController {
    static async getFavorites(req, res, next) {
        try {
            const userId = req.user._id;
            const result = await FavoriteService.getFavorites(userId);

            res.status(200).json(
                new ApiResponse(
                    200,
                    "Favorites retrieved successfully",
                    result
                )
            )
        } catch(err) {
            next(err)
        }
    }

    static async addFavorite(req, res, next) {
        try {
            const { menuItemId } = req.body;
            const userId = req.user._id;

            const result = await FavoriteService.addFavorite(userId, menuItemId);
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