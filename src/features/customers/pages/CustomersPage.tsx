import { useState } from 'react'
import { useNavigate } from 'react-router'
import { MdFilterList, MdAdd, MdPeople } from 'react-icons/md'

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
    return <LoadingSpinner centered size="lg" label="Loading customers…" />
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
              placeholder="Search by name or phone…"
            />
          </div>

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
              ? 'No customers found'
              : `${filteredCustomers.length} customer${filteredCustomers.length !== 1 ? 's' : ''}`}
          </p>
          {filters.status !== 'all' && (
            <Badge variant="primary" size="sm">
              {filters.status.replace('_', ' ')}
            </Badge>
          )}
        </div>

        {/* ── List or Empty State ────────────────────────────────── */}
        {filteredCustomers.length === 0 ? (
          <EmptyState
            icon={<MdPeople className="text-5xl text-slate-300 dark:text-slate-600" />}
            title={
              filters.search || filters.status !== 'all'
                ? 'No matching customers'
                : 'No Customers Yet'
            }
            description={
              filters.search || filters.status !== 'all'
                ? 'Try adjusting your search or filters.'
                : 'Add your first customer to get started.'
            }
            actionLabel={
              filters.search || filters.status !== 'all' ? 'Reset Filters' : 'Add Customer'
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
        title="Delete Customer"
        message={
          customerToDelete
            ? `This will permanently delete ${customerToDelete.name} and all their maintenance history. This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete Customer"
        variant="danger"
      />
    </>
  )
}
