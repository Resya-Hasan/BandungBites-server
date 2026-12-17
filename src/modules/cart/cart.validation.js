const z = require('zod');

const objectId = z.string().regex(/^[0-9a-fA-F]{24}$/, {
    message: 'Invalid menu item ID',
});

const addToCartSchema = z.object({
    items: z.array(
        z.object({
            menuItemId: objectId,
            quantity: z.number().int().positive(),
        })
    ).min(1, { message: 'At least one item is required' }),
});

const updateQuantitySchema = z.object({
    quantity: z.number().int().min(1).max(99),
});

const menuItemIdParamSchema = z.object({ menuItemId: objectId });

module.exports = { addToCartSchema, updateQuantitySchema, menuItemIdParamSchema };