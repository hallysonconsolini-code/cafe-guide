import { z } from "zod"

export const recipeSchema = z.object({
  methodType: z.string().min(1, "Method type is required"),
  name: z.string().min(1, "Name is required").max(100),
  coffeeAmount: z.number().positive("Coffee amount must be positive"),
  waterAmount: z.number().positive("Water amount must be positive"),
  grindSize: z.string().min(1, "Grind size is required"),
  temperature: z.number().min(0).max(100, "Temperature must be between 0-100"),
  totalTime: z.number().int().positive("Total time must be positive"),
  steps: z.array(
    z.object({
      order: z.number().int().nonnegative(),
      description: z.string().min(1),
      duration: z.number().int().nonnegative().optional(),
    })
  ),
  isFavorite: z.boolean().optional().default(false),
})

export const brewHistorySchema = z.object({
  recipeId: z.string().min(1, "Recipe is required"),
  brewedAt: z
    .string()
    .datetime()
    .optional()
    .transform((val) => (val ? new Date(val) : new Date())),
  rating: z.number().int().min(1).max(5).optional().nullable(),
  notes: z.string().max(500).optional().nullable(),
})

export type RecipeInput = z.infer<typeof recipeSchema>
export type BrewHistoryInput = z.infer<typeof brewHistorySchema>
