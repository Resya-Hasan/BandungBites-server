const z = require('zod');

const addToCartSchema = z.object({
    items: z.array(
        z.object({
            menuItemId: z.string().regex(/^[0-9a-fA-F]{24}$/, {
                message: 'Invalid menu item ID',
            }),
            quantity: z.number().int().positive(),
        })
    ).min(1, { message: 'At least one item is required' }),
});

module.exports = { addToCartSchema };