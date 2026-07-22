import { useState } from 'react'
import { useNavigate } from 'react-router'
import { MdFilterList, MdPeople, MdTableChart } from 'react-icons/md'

import { useCustomers }              from '../hooks/useCustomers'
import { CustomerCard }              from '../components/CustomerCard'
import { CustomerFiltersDrawer }     from '../components/CustomerFilters'
import { SearchInput }               from '@/components/ui/SearchInput'
import { LoadingSpinner }            from '@/components/ui/LoadingSpinner'
import { EmptyState }                from '@/components/ui/EmptyState'
import { ConfirmDialog }             from '@/components/ui/ConfirmDialog'
import { Badge }                     from '@/components/ui/Badge'
import { FloatingActionButton }      from '@/features/dashboard/components/FloatingActionButton'
import type { Customer }             from '@/types/customer.types'
import { ROUTES }                    from '@/routes/routes.constants'
import { useLanguage }               from '@/hooks/useLanguage'

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * CustomersPage — the main customer list screen.
 *
 * Layout:
 *  - Sticky search bar + filter button
 *  - Active filter indicator badge
 *  - Scrollable list of CustomerCards
 *  - Empty state when no results
 *  - Delete confirmation dialog
 *  - FAB (+ Add Customer)
 */
export default function CustomersPage() {
  const navigate = useNavigate()
  const { t } = useLanguage()
  const {
    filteredCustomers,
    isLoading,
    filters,
    setFilters,
    deleteCustomer,
  } = useCustomers()

  const [isFilterOpen, setIsFilterOpen]  = useState(false)
  const [customerToDelete, setCustomerToDelete] = useState<Customer | null>(null)
  const [isDeleting, setIsDeleting]      = useState(false)

  // ── Derived ───────────────────────────────────────────────────────────
  const activeFilterCount = [
    filters.status !== 'all',
    filters.sortBy !== 'nextMaintenanceDate',
  ].filter(Boolean).length

  // ── Handlers ──────────────────────────────────────────────────────────
  const handleDeleteConfirm = async () => {
    if (!customerToDelete) return
    setIsDeleting(true)
    deleteCustomer(customerToDelete.id)
    setIsDeleting(false)
    setCustomerToDelete(null)
  }

  const handleResetFilters = () => {
    setFilters({ status: 'all', sortBy: 'nextMaintenanceDate', sortDirection: 'asc' })
  }

  // ── Render ────────────────────────────────────────────────────────────
  if (isLoading) {
    return <LoadingSpinner centered size="lg" label={t('loadingCustomers')} />
  }

  return (
    <>
      <div className="flex flex-col gap-4 pb-6 animate-fade-in">

        {/* ── Search + Filter row ─────────────────────────────────── */}
        <div className="flex gap-2 items-center">
          <div className="flex-1">
            <SearchInput
              value={filters.search}
              onChange={(v) => setFilters({ search: v })}
              placeholder={t('searchPlaceholder')}
            />
          </div>

          {/* Table view button */}
          <button
            onClick={() => navigate(ROUTES.CUSTOMER_TABLE)}
            aria-label="Table view"
            className="
              flex items-center justify-center
              w-11 h-11 rounded-2xl shrink-0
              bg-white dark:bg-slate-800
              border border-slate-200 dark:border-slate-700
              text-slate-600 dark:text-slate-300
              shadow-card
              active:scale-90 transition-all duration-150
            "
          >
            <MdTableChart className="text-xl" />
          </button>

          {/* Filter button */}
          <button
            onClick={() => setIsFilterOpen(true)}
            aria-label="Open filters"
            className="
              relative flex items-center justify-center
              w-11 h-11 rounded-2xl shrink-0
              bg-white dark:bg-slate-800
              border border-slate-200 dark:border-slate-700
              text-slate-600 dark:text-slate-300
              shadow-card
              active:scale-90 transition-all duration-150
            "
          >
            <MdFilterList className="text-xl" />
            {/* Active filter dot */}
            {activeFilterCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* ── Results count ──────────────────────────────────────── */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {filteredCustomers.length === 0
              ? t('noCustomersFound')
              : t('customerCount', { count: filteredCustomers.length })}
          </p>
          {filters.status !== 'all' && (
            <Badge variant="primary" size="sm">
              {t(filters.status)}
            </Badge>
          )}
        </div>

        {/* ── List or Empty State ────────────────────────────────── */}
        {filteredCustomers.length === 0 ? (
          <EmptyState
            icon={<MdPeople className="text-5xl text-slate-300 dark:text-slate-600" />}
            title={
              filters.search || filters.status !== 'all'
                ? t('noMatchingCustomers')
                : t('noCustomersYet')
            }
            description={
              filters.search || filters.status !== 'all'
                ? t('tryAdjusting')
                : t('addFirstCustomer')
            }
            actionLabel={
              filters.search || filters.status !== 'all' ? t('resetFilters') : t('addCustomer')
            }
            onAction={
              filters.search || filters.status !== 'all'
                ? handleResetFilters
                : () => navigate(ROUTES.CUSTOMER_ADD)
            }
          />
        ) : (
          <div className="flex flex-col gap-3">
            {filteredCustomers.map((customer) => (
              <CustomerCard
                key={customer.id}
                customer={customer}
                onDelete={setCustomerToDelete}
              />
            ))}
          </div>
        )}

      </div>

      {/* ── Floating Action Button ──────────────────────────────── */}
      <FloatingActionButton />

      {/* ── Filters Drawer ─────────────────────────────────────── */}
      <CustomerFiltersDrawer
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        filters={filters}
        onFilters={setFilters}
        onReset={handleResetFilters}
      />

      {/* ── Delete Confirmation ────────────────────────────────── */}
      <ConfirmDialog
        isOpen={customerToDelete !== null}
        onClose={() => setCustomerToDelete(null)}
        onConfirm={handleDeleteConfirm}
        isLoading={isDeleting}
        title={t('deleteCustomerConfirmTitle')}
        message={
          customerToDelete
            ? t('deleteCustomerConfirmMsg', { name: customerToDelete.name })
            : ''
        }
        confirmLabel={t('deleteCustomerBtn')}
        variant="danger"
      />
    </>
  )
}
