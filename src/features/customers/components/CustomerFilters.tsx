import { Drawer }  from '@/components/ui/Drawer'
import { Button }  from '@/components/ui/Button'
import type { CustomerFilters } from '@/types/customer.types'
import type { CustomerStatus }  from '@/types/common.types'
import { MdFilterList, MdSort } from 'react-icons/md'
import { useLanguage } from '@/hooks/useLanguage'

// ─── Types ────────────────────────────────────────────────────────────────────

interface CustomerFiltersDrawerProps {
  isOpen:     boolean
  onClose:    () => void
  filters:    CustomerFilters
  onFilters:  (f: Partial<CustomerFilters>) => void
  onReset:    () => void
}

// ─── Config ───────────────────────────────────────────────────────────────────

const STATUS_OPTIONS: { value: CustomerStatus | 'all'; labelKey: string }[] = [
  { value: 'all',      labelKey: 'allCustomers' },
  { value: 'active',   labelKey: 'active' },
  { value: 'upcoming', labelKey: 'upcoming7Days' },
  { value: 'due_today',labelKey: 'dueToday' },
  { value: 'overdue',  labelKey: 'overdue' },
]

const SORT_OPTIONS: { value: CustomerFilters['sortBy']; labelKey: string }[] = [
  { value: 'nextMaintenanceDate', labelKey: 'sortByDate' },
  { value: 'name',                labelKey: 'nameAz' },
  { value: 'createdAt',           labelKey: 'dateAdded' },
]

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * CustomerFiltersDrawer — bottom sheet for status filter + sort options.
 */
export function CustomerFiltersDrawer({
  isOpen,
  onClose,
  filters,
  onFilters,
  onReset,
}: CustomerFiltersDrawerProps) {
  const { t } = useLanguage()

  const hasActiveFilters =
    filters.status !== 'all' || filters.sortBy !== 'nextMaintenanceDate'

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title={t('filterAndSort')} showHandle>
      <div className="flex flex-col gap-6 pb-2">

        {/* ── Status filter ────────────────────────────────────────── */}
        <div>
          <FilterSectionLabel icon={<MdFilterList />} label={t('filterByStatus')} />
          <div className="flex flex-wrap gap-2 mt-2">
            {STATUS_OPTIONS.map((opt) => (
              <PillButton
                key={opt.value}
                label={t(opt.labelKey)}
                isActive={filters.status === opt.value}
                onClick={() => onFilters({ status: opt.value })}
              />
            ))}
          </div>
        </div>

        {/* ── Sort ─────────────────────────────────────────────────── */}
        <div>
          <FilterSectionLabel icon={<MdSort />} label={t('sortBy')} />
          <div className="flex flex-wrap gap-2 mt-2">
            {SORT_OPTIONS.map((opt) => (
              <PillButton
                key={opt.value}
                label={t(opt.labelKey)}
                isActive={filters.sortBy === opt.value}
                onClick={() => onFilters({ sortBy: opt.value })}
              />
            ))}
          </div>

          {/* Direction toggle */}
          <div className="flex gap-2 mt-2">
            <PillButton
              label={t('ascending')}
              isActive={filters.sortDirection === 'asc'}
              onClick={() => onFilters({ sortDirection: 'asc' })}
            />
            <PillButton
              label={t('descending')}
              isActive={filters.sortDirection === 'desc'}
              onClick={() => onFilters({ sortDirection: 'desc' })}
            />
          </div>
        </div>

        {/* ── Actions ──────────────────────────────────────────────── */}
        <div className="flex gap-2">
          {hasActiveFilters && (
            <Button variant="outline" fullWidth onClick={onReset}>
              {t('resetFilters')}
            </Button>
          )}
          <Button variant="primary" fullWidth onClick={onClose}>
            {t('apply')}
          </Button>
        </div>

      </div>
    </Drawer>
  )
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function FilterSectionLabel({
  icon,
  label,
}: {
  icon:  React.ReactNode
  label: string
}) {
  return (
    <div className="flex items-center gap-1.5 font-sans">
      <span className="text-slate-400 dark:text-slate-500">{icon}</span>
      <span className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
        {label}
      </span>
    </div>
  )
}

function PillButton({
  label,
  isActive,
  onClick,
}: {
  label:    string
  isActive: boolean
  onClick:  () => void
}) {
  return (
    <button
      onClick={onClick}
      className={[
        'px-3.5 py-2 rounded-2xl text-sm font-medium transition-all duration-150 active:scale-95',
        isActive
          ? 'bg-primary-600 text-white shadow-card'
          : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600',
      ].join(' ')}
    >
      {label}
    </button>
  )
}
