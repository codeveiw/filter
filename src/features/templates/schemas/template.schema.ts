import { z } from 'zod'

export const templateItemSchema = z.object({
  id:    z.string().optional(),
  label: z.string().min(1, 'Item name is required').max(100, 'Item name is too long').trim(),
  order: z.number().int().min(0),
  replacementIntervalMonths: z.number().int().min(1, 'Replacement interval is required for water filter stages').optional(),
  defaultCost: z.number().min(0, 'Cost must be a positive value').optional(),
  defaultPrice: z.number().min(0, 'Price must be a positive value').optional(),
  defaultNotes: z.string().max(200, 'Notes are too long').optional(),
  color: z.string().max(20, 'Color is too long').optional(),
  icon: z.string().max(50, 'Icon is too long').optional(),
  estimatedTime: z.string().max(50, 'Estimated time is too long').optional(),
})

export const templateSchema = z.object({
  name: z
    .string()
    .min(2, 'Template name must be at least 2 characters')
    .max(100, 'Template name is too long')
    .trim(),

  description: z
    .string()
    .max(300, 'Description is too long')
    .optional(),

  category: z.enum(['water_filter', 'air_conditioner', 'custom'], {
    errorMap: () => ({ message: 'Please choose a template category' }),
  }),

  defaultMaintenanceInterval: z.coerce
    .number()
    .min(1, 'Default interval must be at least 1 month'),

  items: z
    .array(templateItemSchema)
    .min(1, 'Add at least one maintenance item'),
}).superRefine((data, ctx) => {
  if (data.category === 'water_filter') {
    data.items.forEach((item, index) => {
      if (!item.replacementIntervalMonths) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['items', index, 'replacementIntervalMonths'],
          message: 'Replacement interval is required for water filter stages',
        })
      }
    })
  }
})

export type TemplateSchemaValues = z.infer<typeof templateSchema>
