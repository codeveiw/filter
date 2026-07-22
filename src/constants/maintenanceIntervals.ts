/**
 * Maintenance interval options in months
 */
export const MAINTENANCE_INTERVAL_OPTIONS = [
  { value: 1,  label: '1 Month', translationKey: 'oneMonth' },
  { value: 3,  label: '3 Months', translationKey: 'threeMonths' },
  { value: 6,  label: '6 Months', translationKey: 'sixMonths' },
  { value: 12, label: '1 Year', translationKey: 'oneYear' },
] as const;

export type MaintenanceIntervalOption = typeof MAINTENANCE_INTERVAL_OPTIONS[number]['value'];
