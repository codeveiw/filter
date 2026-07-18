import type { ServiceCategory } from '@/types/common.types'
import { SERVICE_CATEGORY_LABELS } from '@/constants/serviceCategories'

/**
 * Format a phone number for display.
 *
 * @example formatPhone('01012345678') → '010-1234-5678'
 */
export function formatPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, '')
  if (cleaned.length === 11) {
    return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 7)}-${cleaned.slice(7)}`
  }
  return phone
}

/**
 * Get human-readable service category label.
 */
export function formatServiceCategory(
  category: ServiceCategory,
  customCategory?: string
): string {
  if (category === 'custom' && customCategory) {
    return customCategory
  }
  return SERVICE_CATEGORY_LABELS[category]
}

/**
 * Truncate a string to a max length with ellipsis.
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return `${text.slice(0, maxLength)}…`
}

/**
 * Get initials from a full name (max 2 characters).
 *
 * @example getInitials('Ahmed Mohamed') → 'AM'
 */
export function getInitials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}
