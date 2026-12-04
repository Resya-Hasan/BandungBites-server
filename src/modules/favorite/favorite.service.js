const Favorite = require('./favorite.model');

const addFavorite = async (userId, menuId) => {
    const existingFavorite = await Favorite.findOne({ user: userId, menuItem: menuId });
    if (existingFavorite) {
        await Favorite.findByIdAndDelete(existingFavorite._id);

        return {
            message: 'Menu item removed from favorites successfully',
            isFavorite: false
        };
    }

    await Favorite.create({ user: userId, menuItem: menuId });

    return {
        message: 'Menu item added to favorites successfully',
        isFavorite: true
    }
}

module.exports = {
    addFavorite
}