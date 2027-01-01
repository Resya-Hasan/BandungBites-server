const MenuItem = require("./menu.model");
const ApiError = require("../../utils/ApiError");
const cloudinary = require("../../config/cloudinary");

const getAllMenuItems = async (search) => {
    const filter = {};

    if (search) {
        filter.name_id = {
            $regex: search,
            $options: "i"
        };
    }

    const menuItems = await MenuItem.find(filter)
        .populate("category", "name_id")
        .exec();

    return menuItems;
};

const getMenuItemById = async (id) => {
    const menuItem = await MenuItem.findById(id)
        .populate("category", "name_id")
        .exec();

    if (!menuItem) {
        throw new ApiError(404, "Menu item not found");
    }

    return menuItem;
}

const createMenuItem = async (data) => {
    const menuItem = await MenuItem.create(data);

    return menuItem;
};

const updateMenuItem = async (id, data) => {
    const oldMenuItem = await MenuItem.findById(id);

    if (!oldMenuItem) {
        if (data.imagePublicId) {
            await cloudinary.uploader.destroy(data.imagePublicId);
        }

        throw new ApiError(404, "Menu item not found");
    }

    const oldPublicId = oldMenuItem.imagePublicId;
    const newPublicId = data.imagePublicId;

    let updatedMenuItem;

    try {
        updatedMenuItem = await MenuItem.findByIdAndUpdate(
            id,
            { $set: data },
            {
                new: true,
                runValidators: true
            }
        );
    } catch (err) {
        if (newPublicId && newPublicId !== oldPublicId) {
            await cloudinary.uploader.destroy(newPublicId).catch(
                (cleanupError) => {
                    console.error("Failed to cleanup new image:", cleanupError);
                }
            );
        }

        throw err;
    }

    if (oldPublicId && newPublicId && oldPublicId !== newPublicId) {
        try {
            await cloudinary.uploader.destroy(oldPublicId);
        } catch (err) {
            console.error("Failed to delete old image:", err);
        }
    }

    return updatedMenuItem;
};

const deleteMenuItem = async (id) => {
    const menuItem = await MenuItem.findByIdAndDelete(id);

    if (!menuItem) {
        throw new ApiError(404, "Menu item not found");
    }

    return menuItem;
};

module.exports = {
    getAllMenuItems,
    getMenuItemById,
    createMenuItem,
    updateMenuItem,
    deleteMenuItem
}