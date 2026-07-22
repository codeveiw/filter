import { useNavigate } from 'react-router'
import {
  MdPhone,
  MdLocationOn,
  MdCalendarToday,
  MdEdit,
  MdDelete,
  MdChevronRight,
} from 'react-icons/md'
import type { Customer } from '@/types/customer.types'
import { ROUTES }        from '@/routes/routes.constants'
import { Avatar }        from '@/components/ui/Avatar'
import { StatusBadge }   from '@/components/ui/StatusBadge'
import { Badge }         from '@/components/ui/Badge'
import { formatDisplayDate, daysFromToday } from '@/utils/dateUtils'
import { formatPhone, formatServiceCategory } from '@/utils/formatUtils'
import { useLanguage }   from '@/hooks/useLanguage'

// ─── Types ────────────────────────────────────────────────────────────────────

interface CustomerCardProps {
  customer:  Customer
  onDelete:  (customer: Customer) => void
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getNextDateLabel(customer: Customer, t: (key: string, r?: Record<string, string | number>) => string): { text: string; urgent: boolean } {
  const days = daysFromToday(customer.nextMaintenanceDate)

  if (days < 0)  return { text: t('daysOverdue', { count: Math.abs(days) }), urgent: true }
  if (days === 0) return { text: t('dueTodayLabel'), urgent: true }
  if (days <= 7)  return { text: t('inDays', { count: days }), urgent: false }
  return { text: formatDisplayDate(customer.nextMaintenanceDate), urgent: false }
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * CustomerCard — a rich, tappable card shown in the customer list.
 */
export function CustomerCard({ customer, onDelete }: CustomerCardProps) {
  const navigate    = useNavigate()
  const { t }       = useLanguage()
  const { text: nextLabel, urgent } = getNextDateLabel(customer, t)

  const handleCardClick = () => {
    navigate(ROUTES.customerDetail(customer.id))
  }

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation()
    navigate(ROUTES.customerEdit(customer.id))
  }

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    onDelete(customer)
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handleCardClick}
      onKeyDown={(e) => e.key === 'Enter' && handleCardClick()}
      className="
        bg-white dark:bg-slate-800
        rounded-3xl shadow-card
        overflow-hidden
        active:scale-[0.98] transition-transform duration-150
        cursor-pointer
        select-none
      "
    >
      {/* ── Top: Avatar + Name + Status ───────────────────────────── */}
      <div className="flex items-start gap-3 p-4 pb-3">
        <Avatar name={customer.name} size="lg" />

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <p className="text-base font-semibold text-slate-900 dark:text-white leading-tight truncate">
              {customer.name}
            </p>
            <StatusBadge status={customer.status} size="sm" />
          </div>
          <div className="mt-1">
            <Badge variant="default" size="sm">
              {formatServiceCategory(customer.serviceCategory, customer.customCategory)}
            </Badge>
          </div>
        </div>
      </div>

      {/* ── Middle: Info rows ──────────────────────────────────────── */}
      <div className="px-4 pb-3 flex flex-col gap-1.5">
        <InfoRow icon={<MdPhone />} text={formatPhone(customer.phone)} />
        <InfoRow icon={<MdLocationOn />} text={customer.address} truncate />
        <InfoRow
          icon={<MdCalendarToday />}
          text={`${t('nextService')}: ${nextLabel}`}
          accent={urgent ? 'danger' : undefined}
        />
      </div>

      {/* ── Bottom: Action buttons ─────────────────────────────────── */}
      <div className="
        flex items-center justify-between
        px-4 py-2.5
        border-t border-slate-50 dark:border-slate-700/50
      ">
        <div className="flex gap-1">
          {/* Edit */}
          <button
            onClick={handleEdit}
            aria-label={`${t('edit')} ${customer.name}`}
            className="
              flex items-center gap-1.5 px-3 py-1.5
              text-xs font-medium
              text-primary-600 dark:text-primary-400
              bg-primary-50 dark:bg-primary-900/20
              rounded-xl
              hover:bg-primary-100 dark:hover:bg-primary-900/40
              active:scale-95 transition-all duration-150
            "
          >
            <MdEdit className="text-sm" />
            {t('edit')}
          </button>

          {/* Delete */}
          <button
            onClick={handleDelete}
            aria-label={`${t('delete')} ${customer.name}`}
            className="
              flex items-center gap-1.5 px-3 py-1.5
              text-xs font-medium
              text-danger-600 dark:text-danger-400
              bg-danger-50 dark:bg-red-900/20
              rounded-xl
              hover:bg-danger-100 dark:hover:bg-red-900/40
              active:scale-95 transition-all duration-150
            "
          >
            <MdDelete className="text-sm" />
            {t('delete')}
          </button>
        </div>

        {/* Details link */}
        <span className="flex items-center gap-0.5 text-xs text-slate-400 dark:text-slate-500">
          {t('details')} <MdChevronRight className="rtl:rotate-180" />
        </span>
      </div>
    </div>
  )
}

// ─── InfoRow helper ───────────────────────────────────────────────────────────

function InfoRow({
  icon,
  text,
  truncate = false,
  accent,
}: {
  icon:      React.ReactNode
  text:      string
  truncate?: boolean
  accent?:   'danger'
}) {
  return (
    <div className="flex items-center gap-2">
      <span className={`text-base shrink-0 ${accent === 'danger' ? 'text-danger-500' : 'text-slate-400 dark:text-slate-500'}`}>
        {icon}
      </span>
      <span className={[
        'text-sm',
        truncate ? 'truncate' : '',
        accent === 'danger'
          ? 'text-danger-600 dark:text-danger-400 font-medium'
          : 'text-slate-600 dark:text-slate-300',
      ].join(' ')}>
        {text}
      </span>
    </div>
  )
}
