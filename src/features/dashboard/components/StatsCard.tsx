import type { ReactNode } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────

type StatCardVariant = 'primary' | 'success' | 'warning' | 'danger'

interface StatsCardProps {
  label:       string
  value:       number
  icon:        ReactNode
  variant?:    StatCardVariant
  /** Optional sub-label below value */
  sublabel?:   string
  onClick?:    () => void
}

// ─── Style maps ───────────────────────────────────────────────────────────────

const VARIANT_STYLES: Record<StatCardVariant, {
  card:    string
  icon:    string
  value:   string
  label:   string
}> = {
  primary: {
    card:  'bg-gradient-to-br from-primary-500 to-primary-700',
    icon:  'bg-white/20',
    value: 'text-white',
    label: 'text-primary-100',
  },
  success: {
    card:  'bg-gradient-to-br from-emerald-400 to-emerald-600',
    icon:  'bg-white/20',
    value: 'text-white',
    label: 'text-emerald-100',
  },
  warning: {
    card:  'bg-gradient-to-br from-amber-400 to-orange-500',
    icon:  'bg-white/20',
    value: 'text-white',
    label: 'text-amber-100',
  },
  danger: {
    card:  'bg-gradient-to-br from-rose-500 to-red-700',
    icon:  'bg-white/20',
    value: 'text-white',
    label: 'text-rose-100',
  },
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * StatsCard — colorful KPI card for the dashboard.
 *
 * Each card shows a metric (number) with an icon and label.
 * Gradient backgrounds make them visually pop.
 * Clickable for filtering customers by that status.
 *
 * @example
 * <StatsCard
 *   label="Total Customers"
 *   value={42}
 *   icon={<MdPeople />}
 *   variant="primary"
 * />
 */
export function StatsCard({
  label,
  value,
  icon,
  variant  = 'primary',
  sublabel,
  onClick,
}: StatsCardProps) {
  const styles = VARIANT_STYLES[variant]

  return (
    <div
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
      className={[
        'rounded-3xl p-4 shadow-float',
        'flex flex-col justify-between gap-3',
        'min-h-[120px]',
        styles.card,
        onClick
          ? 'cursor-pointer active:scale-[0.97] transition-transform duration-150'
          : '',
      ].join(' ')}
    >
      {/* Top row: label + icon */}
      <div className="flex items-start justify-between">
        <p className={`text-sm font-medium leading-tight ${styles.label}`}>
          {label}
        </p>
        <div className={`w-9 h-9 rounded-2xl flex items-center justify-center text-white text-xl shrink-0 ${styles.icon}`}>
          {icon}
        </div>
      </div>

      {/* Value */}
      <div>
        <p className={`text-4xl font-bold leading-none tabular-nums ${styles.value}`}>
          {value}
        </p>
        {sublabel && (
          <p className={`text-xs mt-1 ${styles.label}`}>
            {sublabel}
          </p>
        )}
      </div>
    </div>
  )
}
