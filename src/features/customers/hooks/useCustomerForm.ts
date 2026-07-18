import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { customerSchema, type CustomerSchemaValues } from '../schemas/customer.schema'
import type { Customer } from '@/types/customer.types'
import { todayISO } from '@/utils/dateUtils'

// ─── Types ────────────────────────────────────────────────────────────────────

interface UseCustomerFormOptions {
  /** When provided, the form is pre-filled (edit mode) */
  defaultValues?: Customer
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

/**
 * useCustomerForm — wraps React Hook Form with Zod resolver.
 *
 * Returns the standard react-hook-form methods so CustomerForm.tsx
 * can spread them without knowing about Zod or the schema.
 *
 * Mode: 'onChange' shows validation errors as the user types,
 * giving immediate feedback — important for mobile forms.
 */
export function useCustomerForm({ defaultValues }: UseCustomerFormOptions = {}) {
  const form = useForm<CustomerSchemaValues>({
    resolver:     zodResolver(customerSchema),
    mode:         'onChange',
    defaultValues: defaultValues
      ? {
          name:                defaultValues.name,
          phone:               defaultValues.phone,
          address:             defaultValues.address,
          serviceCategory:     defaultValues.serviceCategory,
          customCategory:      defaultValues.customCategory ?? '',
          installationDate:    defaultValues.installationDate,
          maintenanceInterval: defaultValues.maintenanceInterval,
          notes:               defaultValues.notes ?? '',
          templateId:          defaultValues.templateId ?? '',
        }
      : {
          // Sensible defaults for new customer form
          serviceCategory:     'water_filter',
          installationDate:    todayISO(),
          maintenanceInterval: 3,
          customCategory:      '',
          notes:               '',
          templateId:          '',
        },
  })

  return form
}
