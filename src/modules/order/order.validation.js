const { z } = require('zod');

const createOrderSchema = z.object({
    items: z.array(z.object({
        menuItemId: z.string().min(1, {
            message: "Menu item ID is required"
        }),
        quantity: z.number().min(1, {
            message: "Quantity must be greater than zero"
        }),
        notesItem: z.string().optional()
    })).min(1, {
        message: "At least one item is required"
    }),

    notes: z.string().optional(),

    type: z.enum(['dine-in', 'takeaway', 'delivery']),

    tableNumber: z.string().optional(),

    deliveryAddress: z.string().optional()

}).superRefine((data, ctx) => {

    if (data.type === 'dine-in' && !data.tableNumber?.trim()) {
        ctx.addIssue({
            code: 'custom',
            path: ['tableNumber'],
            message: 'Table number is required for dine-in orders'
        });
    }

    if (data.type === 'delivery' && !data.deliveryAddress?.trim()) {
        ctx.addIssue({
            code: 'custom',
            path: ['deliveryAddress'],
            message: 'Delivery address is required for delivery orders'
        });
    }

});

const statusUpdateSchema = z.object({
    status: z.enum([
        'pending',
        'confirmed',
        'preparing',
        'ready',
        'completed',
        'cancelled'
    ], {
        message: 'Invalid status value'
    })
})

module.exports = {
    createOrderSchema,
    statusUpdateSchema
};