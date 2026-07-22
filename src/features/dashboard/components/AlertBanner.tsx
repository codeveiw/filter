import { useNavigate } from 'react-router'
import { ROUTES } from '@/routes/routes.constants'
import type { Customer } from '@/types/customer.types'
import { Avatar } from '@/components/ui/Avatar'
import { daysFromToday } from '@/utils/dateUtils'
import { MdWarning, MdSchedule } from 'react-icons/md'
import { useLanguage } from '@/hooks/useLanguage'

// ─── Types ────────────────────────────────────────────────────────────────────

interface AlertBannerProps {
  dueTodayList: Customer[]
  overdueList:  Customer[]
}

// ─── Sub-component: compact customer chip ─────────────────────────────────────

function CustomerChip({
  customer,
  onClick,
  accent,
}: {
  customer: Customer
  onClick:  () => void
  accent:   'warning' | 'danger'
}) {
  const { t } = useLanguage()

  const colors = {
    warning: 'bg-amber-50 border-amber-200 dark:bg-amber-900/20 dark:border-amber-700',
    danger:  'bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-700',
  }

  const textColors = {
    warning: 'text-amber-700 dark:text-amber-300',
    danger:  'text-red-700 dark:text-red-300',
  }

  const daysAgo = daysFromToday(customer.nextMaintenanceDate)
  const subText = daysAgo === 0
    ? t('dueToday')
    : `${Math.abs(daysAgo)} ${t('overdue')}`

  return (
    <button
      onClick={onClick}
      className={[
        'flex items-center gap-2 px-3 py-2.5',
        'rounded-2xl border',
        'active:scale-95 transition-transform duration-150',
        colors[accent],
      ].join(' ')}
    >
      <Avatar name={customer.name} size="sm" />
      <div className="text-left">
        <p className={`text-xs font-semibold leading-tight ${textColors[accent]}`}>
          {customer.name}
        </p>
        <p className={`text-[10px] leading-tight ${textColors[accent]} opacity-70`}>
          {subText}
        </p>
      </div>
    </button>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────

/**
 * AlertBanner — prominent alert section on the dashboard.
 *
 * Shows two inline scrollable strips:
 *  - Due Today  (amber)
 *  - Overdue    (red)
 *
 * Hidden entirely when there are no alerts.
 */
export function AlertBanner({ dueTodayList, overdueList }: AlertBannerProps) {
  const navigate = useNavigate()
  const { t } = useLanguage()

  if (dueTodayList.length === 0 && overdueList.length === 0) return null

  return (
    <div className="flex flex-col gap-3">

      {/* Due Today */}
      {dueTodayList.length > 0 && (
        <div>
          <div className="flex items-center gap-1.5 mb-2">
            <MdSchedule className="text-amber-500 text-lg" />
            <span className="text-sm font-semibold text-amber-700 dark:text-amber-400">
              {t('dueToday')} ({dueTodayList.length})
            </span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hidden">
            {dueTodayList.map((c) => (
              <CustomerChip
                key={c.id}
                customer={c}
                accent="warning"
                onClick={() => navigate(ROUTES.customerDetail(c.id))}
              />
            ))}
          </div>
        </div>
      )}

      {/* Overdue */}
      {overdueList.length > 0 && (
        <div>
          <div className="flex items-center gap-1.5 mb-2">
            <MdWarning className="text-red-500 text-lg" />
            <span className="text-sm font-semibold text-red-700 dark:text-red-400">
              {t('overdue')} ({overdueList.length})
            </span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hidden">
            {overdueList.map((c) => (
              <CustomerChip
                key={c.id}
                customer={c}
                accent="danger"
                onClick={() => navigate(ROUTES.customerDetail(c.id))}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
