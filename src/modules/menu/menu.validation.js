const { z } = require('zod');

const createMenuItemSchema = z.object({
    name_id: z.string().min(1, { message: "Name is required" }),
    name_en: z.string().min(1, { message: "Name is required" }),
    description_id: z.string().min(1, { message: "Description is required" }),
    description_en: z.string().min(1, { message: "Description is required" }),
    price: z.coerce.number().min(0, { message: "Price must be a positive number" }),
    // imageUrl: z.string().url({ message: "Invalid image URL" }).optional(),
    isAvailable: z.enum(["true", "false"]).transform((v) => v === "true").optional(),
    isFeatured: z.enum(["true", "false"]).transform((v) => v === "true").optional(),
    tags: z.preprocess(
        (v) => (v === undefined ? undefined : Array.isArray(v) ? v : [v]),
        z.array(z.string()).optional()
    ),
    category: z.string().min(1, { message: "Category is required" })
})

const updateMenuItemSchema = createMenuItemSchema.partial()
module.exports = {
    createMenuItemSchema,
    updateMenuItemSchema
}