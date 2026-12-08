const Favorite = require('./favorite.model');

const getFavorites = async (userId) => {
    const favorites = await Favorite.find({ user: userId })
        .populate({
            path: 'menuItem',
            select: 'name_id name_en description_id description_en price imageUrl rating category'
        })
        .sort({ createdAt: -1 });

    return favorites;
};

const addFavorite = async (userId, menuItemId) => {
    const existingFavorite = await Favorite.findOne({ user: userId, menuItem: menuItemId });
    if (existingFavorite) {
        await Favorite.findByIdAndDelete(existingFavorite._id);

        return {
            message: 'Menu item removed from favorites successfully',
            isFavorite: false
        };
    }

    await Favorite.create({ user: userId, menuItem: menuItemId });

    return {
        message: 'Menu item added to favorites successfully',
        isFavorite: true
    }
}

module.exports = {
    getFavorites,
    addFavorite
}