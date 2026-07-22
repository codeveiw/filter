import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { templateSchema, type TemplateSchemaValues } from '../schemas/template.schema'
import type { MaintenanceTemplate } from '@/types/template.types'

interface UseTemplateFormOptions {
  defaultValues?: MaintenanceTemplate
}

/**
 * useTemplateForm — Form hook for adding/editing templates.
 */
export function useTemplateForm({ defaultValues }: UseTemplateFormOptions = {}) {
  const form = useForm<TemplateSchemaValues>({
    resolver: zodResolver(templateSchema),
    mode: 'onChange',
    defaultValues: defaultValues
      ? {
          name: defaultValues.name,
          description: defaultValues.description ?? '',
          category: defaultValues.category,
          defaultMaintenanceInterval: defaultValues.defaultMaintenanceInterval,
          items: defaultValues.items.map((item) => ({
            id: item.id,
            label: item.label,
            order: item.order,
            replacementIntervalMonths: item.replacementIntervalMonths,
            defaultCost: item.defaultCost,
            defaultPrice: item.defaultPrice,
            defaultNotes: item.defaultNotes,
            color: item.color,
            icon: item.icon,
            estimatedTime: item.estimatedTime,
          })),
        }
      : {
          name: '',
          description: '',
          category: 'water_filter',
          defaultMaintenanceInterval: 3,
          items: [
            { label: '', order: 0 }
          ],
        },
  })

  return form
}
