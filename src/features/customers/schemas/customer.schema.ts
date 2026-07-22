import { z } from 'zod'

/**
 * Zod schema for the customer form.
 *
 * Rules:
 *  - name:      2–100 chars
 *  - phone:     10–15 digits (Egyptian & international)
 *  - address:   5–200 chars
 *  - customCategory: required only when serviceCategory === 'custom'
 *  - maintenanceInterval: must be a positive number
 */
export const customerSchema = z
  .object({
    name: z
      .string()
      .min(2, 'Name must be at least 2 characters')
      .max(100, 'Name is too long')
      .trim(),

    phone: z
      .string()
      .min(10, 'Phone number must be at least 10 digits')
      .max(15, 'Phone number is too long')
      .regex(/^[0-9+\-\s()]+$/, 'Enter a valid phone number'),

    address: z
      .string()
      .min(5, 'Address must be at least 5 characters')
      .max(200, 'Address is too long')
      .trim(),

    serviceCategory: z.enum(['water_filter', 'air_conditioner', 'custom'], {
      errorMap: () => ({ message: 'Please select a service category' }),
    }),

    customCategory: z.string().max(100).optional(),

    installationDate: z
      .string()
      .optional(),

    maintenanceInterval: z.coerce
      .number()
      .min(1, 'Please select a maintenance interval'),

    templateId: z.string().optional(),

    maintenancePrice: z.coerce
      .number()
      .min(0, 'Price must be a positive number')
      .optional(),

    paidAmount: z.coerce
      .number()
      .min(0, 'Paid amount must be a positive number')
      .optional(),

    remainingAmount: z.coerce
      .number()
      .min(0, 'Remaining amount must be a positive number')
      .optional(),

    notes: z.string().max(500, 'Notes are too long').optional(),

    customItems: z
      .array(
        z.object({
          id: z.string(),
          label: z.string(),
          enabled: z.boolean(),
          nextReplacementDate: z.string().optional(),
        })
      )
      .optional()
      .default([]),
  })
  // Cross-field validation: customCategory required when category is 'custom'
  .superRefine((data, ctx) => {
    if (
      data.serviceCategory === 'custom' &&
      (!data.customCategory || data.customCategory.trim().length < 2)
    ) {
      ctx.addIssue({
        code:    z.ZodIssueCode.custom,
        path:    ['customCategory'],
        message: 'Please describe the custom service (min 2 characters)',
      })
    }
  })

/** Inferred TypeScript type — zero duplication with Zod schema */
export type CustomerSchemaValues = z.infer<typeof customerSchema>
