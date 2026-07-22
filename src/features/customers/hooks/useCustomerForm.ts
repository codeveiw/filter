import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { customerSchema } from '../schemas/customer.schema'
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
  const form = useForm<any>({
    resolver:     zodResolver(customerSchema),
    mode:         'onChange',
    defaultValues: defaultValues
      ? {
          name:                defaultValues.name,
          phone:               defaultValues.phone,
          address:             defaultValues.address,
          serviceCategory:     defaultValues.serviceCategory,
          templateId:         defaultValues.templateId ?? '',
          customCategory:      defaultValues.customCategory ?? '',
          installationDate:    defaultValues.installationDate,
          maintenanceInterval: defaultValues.maintenanceInterval,
          maintenancePrice:    defaultValues.maintenancePrice ?? 0,
          paidAmount:          defaultValues.paidAmount ?? 0,
          remainingAmount:     defaultValues.remainingAmount ?? 0,
          notes:               defaultValues.notes ?? '',
          customItems: (defaultValues.templateSnapshot?.items ?? []).map((item) => ({
            id: item.id,
            label: item.label,
            enabled: !!(item.nextReplacementDate),
            nextReplacementDate: item.nextReplacementDate || '',
          })) || [],
        }
      : {
          // Sensible defaults for new customer form
          serviceCategory:     'water_filter' as const,
          installationDate:    todayISO(),
          maintenanceInterval: 3,
          maintenancePrice:    0,
          paidAmount:          0,
          remainingAmount:     0,
          customCategory:      '',
          templateId:         '',
          notes:               '',
          customItems:        [],
        },
  })

  return form
}
