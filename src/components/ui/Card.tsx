import type { HTMLAttributes, ReactNode } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────

type CardPadding = 'none' | 'sm' | 'md' | 'lg'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children:   ReactNode
  padding?:   CardPadding
  /** Removes shadow, uses border instead (for inner cards) */
  flat?:      boolean
  /** Adds press animation and pointer cursor */
  pressable?: boolean
}

// ─── Style maps ───────────────────────────────────────────────────────────────

const PADDING_STYLES: Record<CardPadding, string> = {
  none: 'p-0',
  sm:   'p-3',
  md:   'p-4',
  lg:   'p-5',
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Card — the primary surface container.
 *
 * Used for customer cards, template cards, stats cards, etc.
 * Supports flat (border-only) mode for nested content.
 *
 * @example
 * <Card padding="md" pressable onClick={() => navigate(route)}>
 *   <CustomerCardContent customer={customer} />
 * </Card>
 */
export function Card({
  children,
  padding    = 'md',
  flat       = false,
  pressable  = false,
  className  = '',
  ...rest
}: CardProps) {
  return (
    <div
      className={[
        // Base surface
        'bg-white dark:bg-slate-800',
        'rounded-2xl',
        // Shadow or border
        flat
          ? 'border border-slate-100 dark:border-slate-700'
          : 'shadow-card',
        // Padding
        PADDING_STYLES[padding],
        // Pressable interaction
        pressable
          ? 'cursor-pointer select-none transition-transform duration-150 active:scale-[0.98] hover:shadow-card-lg'
          : '',
        className,
      ].join(' ')}
      {...rest}
    >
      {children}
    </div>
  )
}
