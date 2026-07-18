import { z } from 'zod'

export const templateItemSchema = z.object({
  id:    z.string().optional(),
  label: z.string().min(1, 'Item name is required').max(100, 'Item name is too long').trim(),
  order: z.number().int().min(0),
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

  items: z
    .array(templateItemSchema)
    .min(1, 'Add at least one maintenance item'),
})

export type TemplateSchemaValues = z.infer<typeof templateSchema>
