/**
 * Maintenance interval options in months
 */
export const MAINTENANCE_INTERVAL_OPTIONS = [
  { value: 1,  label: '1 Month' },
  { value: 3,  label: '3 Months' },
  { value: 6,  label: '6 Months' },
  { value: 12, label: '12 Months (1 Year)' },
] as const;

export type MaintenanceIntervalOption = typeof MAINTENANCE_INTERVAL_OPTIONS[number]['value'];
