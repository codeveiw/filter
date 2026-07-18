import type { ReactNode } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────

type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'purple'
type BadgeSize    = 'sm' | 'md'

interface BadgeProps {
  children:  ReactNode
  variant?:  BadgeVariant
  size?:     BadgeSize
  /** Renders a colored dot before the label */
  dot?:      boolean
  className?: string
}

// ─── Style maps ───────────────────────────────────────────────────────────────

const VARIANT_STYLES: Record<BadgeVariant, string> = {
  default: 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300',
  primary: 'bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300',
  success: 'bg-success-50 text-success-700 dark:bg-green-900/40 dark:text-green-300',
  warning: 'bg-warning-50 text-warning-700 dark:bg-orange-900/40 dark:text-orange-300',
  danger:  'bg-danger-50 text-danger-700 dark:bg-red-900/40 dark:text-red-300',
  purple:  'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
}

const DOT_STYLES: Record<BadgeVariant, string> = {
  default: 'bg-slate-400',
  primary: 'bg-primary-500',
  success: 'bg-success-500',
  warning: 'bg-warning-500',
  danger:  'bg-danger-500',
  purple:  'bg-purple-500',
}

const SIZE_STYLES: Record<BadgeSize, string> = {
  sm: 'text-[10px] px-2 py-0.5 gap-1',
  md: 'text-xs px-2.5 py-1 gap-1.5',
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Badge — small label pill for categories, counts, and indicators.
 *
 * @example
 * <Badge variant="success" dot>Active</Badge>
 * <Badge variant="warning">3 Months</Badge>
 */
export function Badge({
  children,
  variant   = 'default',
  size      = 'md',
  dot       = false,
  className = '',
}: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center font-medium rounded-full whitespace-nowrap',
        VARIANT_STYLES[variant],
        SIZE_STYLES[size],
        className,
      ].join(' ')}
    >
      {dot && (
        <span
          className={`w-1.5 h-1.5 rounded-full shrink-0 ${DOT_STYLES[variant]}`}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  )
}
