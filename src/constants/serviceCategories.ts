import type { ServiceCategory } from '@/types/common.types';

/**
 * Human-readable labels for service categories
 */
export const SERVICE_CATEGORY_LABELS: Record<ServiceCategory, string> = {
  water_filter: 'Water Filter',
  air_conditioner: 'Air Conditioner',
  custom: 'Custom',
} as const;

/**
 * Options for dropdowns
 */
export const SERVICE_CATEGORY_OPTIONS = [
  { value: 'water_filter', label: 'Water Filter' },
  { value: 'air_conditioner', label: 'Air Conditioner' },
  { value: 'custom', label: 'Custom' },
] as const;
