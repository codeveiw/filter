// ─── App-Wide Constants ───────────────────────────────────────────────────

export const APP_NAME = 'FilterPro' as const;
export const APP_VERSION = '1.0.0' as const;

/**
 * localStorage key prefixes — keeps keys organized
 */
export const STORAGE_KEYS = {
  CUSTOMERS: 'filterpro_customers',
  MAINTENANCE_RECORDS: 'filterpro_maintenance_records',
  TEMPLATES: 'filterpro_templates',
  SETTINGS: 'filterpro_settings',
  THEME: 'filterpro_theme',
} as const;

/**
 * Days thresholds for status calculation
 */
export const STATUS_THRESHOLDS = {
  /** Maintenance is "due today" if within 0 days */
  DUE_TODAY_DAYS: 0,
  /** Maintenance is "upcoming" if within 7 days */
  UPCOMING_DAYS: 7,
} as const;

/**
 * Default pagination
 */
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
} as const;
