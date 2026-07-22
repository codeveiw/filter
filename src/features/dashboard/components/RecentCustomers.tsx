import { useNavigate } from 'react-router'
import type { Customer } from '@/types/customer.types'
import { ROUTES } from '@/routes/routes.constants'
import { Avatar } from '@/components/ui/Avatar'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { EmptyState } from '@/components/ui/EmptyState'
import { formatDisplayDate } from '@/utils/dateUtils'
import { MdPeople, MdChevronRight } from 'react-icons/md'
import { useLanguage } from '@/hooks/useLanguage'

// ─── Types ────────────────────────────────────────────────────────────────────

interface RecentCustomersProps {
  customers: Customer[]
}

// ─── Sub-component: single row ────────────────────────────────────────────────

interface CustomerRowProps {
  customer: Customer
  onClick:  () => void
}

function CustomerRow({ customer, onClick }: CustomerRowProps) {
  const { t } = useLanguage()

  return (
    <button
      onClick={onClick}
      className="
        w-full flex items-center gap-3 p-3
        rounded-2xl
        hover:bg-slate-50 dark:hover:bg-slate-700/50
        active:scale-[0.98] transition-all duration-150
        text-left
      "
    >
      {/* Avatar */}
      <Avatar name={customer.name} size="md" />

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-slate-800 dark:text-white truncate">
          {customer.name}
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
          {t('next')}: {formatDisplayDate(customer.nextMaintenanceDate)}
        </p>
      </div>

      {/* Status + chevron */}
      <div className="flex items-center gap-1.5 shrink-0">
        <StatusBadge status={customer.status} size="sm" />
        <MdChevronRight className="text-slate-300 dark:text-slate-600 text-lg" />
      </div>
    </button>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────

/**
 * RecentCustomers — shows the 5 most recently added customers.
 *
 * Each row is tappable — navigates to the customer detail page.
 * Shows EmptyState when no customers have been added yet.
 */
export function RecentCustomers({ customers }: RecentCustomersProps) {
  const navigate = useNavigate()
  const { t } = useLanguage()

  return (
    <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-card overflow-hidden">

      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <h2 className="text-base font-semibold text-slate-800 dark:text-white">
          {t('recentCustomers')}
        </h2>
        <button
          onClick={() => navigate(ROUTES.CUSTOMERS)}
          className="text-xs font-medium text-primary-600 dark:text-primary-400 hover:underline"
        >
          {t('seeAll')}
        </button>
      </div>

      {/* List */}
      {customers.length === 0 ? (
        <div className="pb-4">
          <EmptyState
            icon={<MdPeople className="text-4xl text-slate-300 dark:text-slate-600" />}
            title={t('noCustomersYet')}
            description={t('addFirstCustomer')}
          />
        </div>
      ) : (
        <div className="px-1 pb-3">
          {customers.map((customer) => (
            <CustomerRow
              key={customer.id}
              customer={customer}
              onClick={() => navigate(ROUTES.customerDetail(customer.id))}
            />
          ))}
        </div>
      )}
    </div>
  )
}
