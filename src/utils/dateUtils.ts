import { addMonths, format, differenceInDays, parseISO, isToday, isBefore } from 'date-fns'
import type { ISODateString, CustomerStatus } from '@/types/common.types'
import { STATUS_THRESHOLDS } from '@/constants/app.constants'

/**
 * Calculate the next maintenance date by adding N months to a given date.
 *
 * @param fromDate - ISO date string to add months to
 * @param intervalMonths - Number of months to add
 * @returns ISO date string of the next maintenance date
 */
export function calculateNextMaintenanceDate(
  fromDate: ISODateString,
  intervalMonths: number
): ISODateString {
  const next = addMonths(parseISO(fromDate), intervalMonths)
  return format(next, 'yyyy-MM-dd')
}

/**
 * Derive customer status from the next maintenance date.
 *
 * Rules:
 * - overdue:    next date is in the past
 * - due_today:  next date is today
 * - upcoming:   next date is within 7 days
 * - active:     next date is more than 7 days away
 */
export function deriveCustomerStatus(nextMaintenanceDate: ISODateString): CustomerStatus {
  const next = parseISO(nextMaintenanceDate)
  const today = new Date()

  if (isToday(next)) return 'due_today'
  if (isBefore(next, today)) return 'overdue'

  const daysUntil = differenceInDays(next, today)
  if (daysUntil <= STATUS_THRESHOLDS.UPCOMING_DAYS) return 'upcoming'

  return 'active'
}

/**
 * Format a date for display in the UI.
 *
 * @example formatDisplayDate('2025-03-15') → 'Mar 15, 2025'
 */
export function formatDisplayDate(date: ISODateString): string {
  return format(parseISO(date), 'MMM d, yyyy')
}

/**
 * Returns how many days until/since a date.
 *
 * Positive = future, Negative = past
 */
export function daysFromToday(date: ISODateString): number {
  return differenceInDays(parseISO(date), new Date())
}

/**
 * Get today's date as ISO string.
 */
export function todayISO(): ISODateString {
  return format(new Date(), 'yyyy-MM-dd')
}
