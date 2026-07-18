import type { CustomerStatus } from '@/types/common.types'
import { Badge } from './Badge'

// ─── Types ────────────────────────────────────────────────────────────────────

interface StatusBadgeProps {
  status: CustomerStatus
  size?:  'sm' | 'md'
}

// ─── Config ───────────────────────────────────────────────────────────────────

type StatusConfig = {
  label:   string
  variant: 'success' | 'warning' | 'danger' | 'primary'
}

const STATUS_CONFIG: Record<CustomerStatus, StatusConfig> = {
  active:    { label: 'Active',     variant: 'success' },
  upcoming:  { label: 'Upcoming',   variant: 'primary' },
  due_today: { label: 'Due Today',  variant: 'warning' },
  overdue:   { label: 'Overdue',    variant: 'danger'  },
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * StatusBadge — displays a customer's maintenance status as a colored badge.
 *
 * Status is derived at runtime from the next maintenance date:
 *  - active:    > 7 days away
 *  - upcoming:  ≤ 7 days away
 *  - due_today: today
 *  - overdue:   in the past
 *
 * @example
 * <StatusBadge status={customer.status} />
 */
export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const { label, variant } = STATUS_CONFIG[status]

  return (
    <Badge variant={variant} size={size} dot>
      {label}
    </Badge>
  )
}
