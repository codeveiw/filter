import type { ReactNode } from 'react'
import { Button } from './Button'

// ─── Types ────────────────────────────────────────────────────────────────────

interface EmptyStateProps {
  /** Large icon displayed at the top */
  icon:         ReactNode
  /** Primary message */
  title:        string
  /** Supporting description */
  description?: string
  /** Optional CTA button label */
  actionLabel?: string
  /** CTA button handler */
  onAction?:    () => void
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * EmptyState — displayed when a list has no items.
 *
 * Used in:
 *  - Customers list (no customers added yet)
 *  - Templates list (no templates)
 *  - Search results (no matches)
 *  - Maintenance history (no records)
 *
 * @example
 * <EmptyState
 *   icon={<MdPeople className="text-5xl text-slate-300" />}
 *   title="No Customers Yet"
 *   description="Add your first customer to get started."
 *   actionLabel="Add Customer"
 *   onAction={() => navigate(ROUTES.CUSTOMER_ADD)}
 * />
 */
export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-8 text-center animate-fade-in">

      {/* Icon container */}
      <div className="
        w-20 h-20 rounded-3xl
        bg-slate-100 dark:bg-slate-800
        flex items-center justify-center
        mb-5
      ">
        {icon}
      </div>

      {/* Title */}
      <h3 className="text-base font-semibold text-slate-700 dark:text-slate-200">
        {title}
      </h3>

      {/* Description */}
      {description && (
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">
          {description}
        </p>
      )}

      {/* CTA */}
      {actionLabel && onAction && (
        <div className="mt-6">
          <Button variant="primary" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  )
}
