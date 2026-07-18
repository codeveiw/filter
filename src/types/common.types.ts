// ─── Global TypeScript Types ───────────────────────────────────────────────

/**
 * Reusable ID type — all entities use UUID strings
 */
export type ID = string;

/**
 * ISO 8601 date string — e.g. "2025-03-15"
 * We store dates as strings for localStorage compatibility
 */
export type ISODateString = string;

/**
 * Service category options
 */
export type ServiceCategory = 'water_filter' | 'air_conditioner' | 'custom';

/**
 * Maintenance interval in months
 */
export type MaintenanceInterval = 1 | 3 | 6 | 12 | number;

/**
 * Customer status derived from next maintenance date
 */
export type CustomerStatus = 'active' | 'due_today' | 'overdue' | 'upcoming';

/**
 * Theme preference
 */
export type ThemeMode = 'light' | 'dark' | 'system';

/**
 * Generic async operation state
 */
export interface AsyncState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
}

/**
 * Paginated response wrapper
 */
export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

/**
 * Sort direction
 */
export type SortDirection = 'asc' | 'desc';

/**
 * Generic sort config
 */
export interface SortConfig<T extends string> {
  field: T;
  direction: SortDirection;
}
