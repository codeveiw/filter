import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from 'react'
import type { Customer, CustomerFormValues, CustomerFilters } from '@/types/customer.types'
import type { MaintenanceItem } from '@/types/maintenance.types'
import { customerRepository } from '@/services/database/customerRepository'
import { maintenanceRepository } from '@/services/database/maintenanceRepository'
import { notificationService } from '@/services/notifications/notificationService'
import { useDebounce } from '@/hooks'

// ─── Context shape ────────────────────────────────────────────────────────────

interface CustomerContextValue {
  // Data
  customers:         Customer[]
  filteredCustomers: Customer[]
  isLoading:         boolean

  // CRUD operations
  addCustomer:             (values: CustomerFormValues) => Customer
  updateCustomer:          (id: string, values: Partial<CustomerFormValues>) => Customer | null
  deleteCustomer:          (id: string) => boolean
  updateNextMaintenance:   (id: string, completedAt: string, itemsSnapshot?: MaintenanceItem[]) => void
  refreshCustomers:        () => void

  // Filters
  filters:    CustomerFilters
  setFilters: (filters: Partial<CustomerFilters>) => void
}

// ─── Defaults ─────────────────────────────────────────────────────────────────

const DEFAULT_FILTERS: CustomerFilters = {
  search:        '',
  status:        'all',
  sortBy:        'nextMaintenanceDate',
  sortDirection: 'asc',
}

// ─── Context ─────────────────────────────────────────────────────────────────

const CustomerContext = createContext<CustomerContextValue | null>(null)

// ─── Provider ─────────────────────────────────────────────────────────────────

export function CustomerProvider({ children }: { children: ReactNode }) {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [filters, setFiltersState] = useState<CustomerFilters>(DEFAULT_FILTERS)

  // Debounce search to avoid filtering on every keystroke
  const debouncedSearch = useDebounce(filters.search, 300)

  // ── Load data on mount ────────────────────────────────────────────────
  useEffect(() => {
    setCustomers(customerRepository.getAll())
    setIsLoading(false)
  }, [])

  // ── Sync local notifications reminders ───────────────────────────────
  useEffect(() => {
    if (!isLoading) {
      notificationService.scheduleReminders(customers)
    }
  }, [customers, isLoading])

  // ── CRUD ──────────────────────────────────────────────────────────────
  const addCustomer = useCallback((values: CustomerFormValues): Customer => {
    const created = customerRepository.create(values)
    setCustomers(customerRepository.getAll())
    return created
  }, [])

  const updateCustomer = useCallback(
    (id: string, values: Partial<CustomerFormValues>): Customer | null => {
      const updated = customerRepository.update(id, values)
      if (updated) setCustomers(customerRepository.getAll())
      return updated
    },
    []
  )

  const deleteCustomer = useCallback((id: string): boolean => {
    const result = customerRepository.delete(id)
    if (result) {
      maintenanceRepository.deleteByCustomerId(id)
      setCustomers(customerRepository.getAll())
    }
    return result
  }, [])

  const updateNextMaintenance = useCallback((id: string, completedAt: string, itemsSnapshot?: MaintenanceItem[]): void => {
    customerRepository.updateNextMaintenance(id, completedAt, itemsSnapshot)
    setCustomers(customerRepository.getAll())
  }, [])

  const refreshCustomers = useCallback(() => {
    setCustomers(customerRepository.getAll())
  }, [])

  // ── Filters ───────────────────────────────────────────────────────────
  const setFilters = useCallback((partial: Partial<CustomerFilters>) => {
    setFiltersState((prev) => ({ ...prev, ...partial }))
  }, [])

  // ── Derived: filtered + sorted list ───────────────────────────────────
  const filteredCustomers = (() => {
    let result = [...customers]

    // Search filter (debounced)
    if (debouncedSearch.trim()) {
      const q = debouncedSearch.toLowerCase()
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.phone.includes(q)
      )
    }

    // Status filter
    if (filters.status !== 'all') {
      result = result.filter((c) => c.status === filters.status)
    }

    // Sort
    result.sort((a, b) => {
      const dir = filters.sortDirection === 'asc' ? 1 : -1
      switch (filters.sortBy) {
        case 'nextMaintenanceDate':
          return a.nextMaintenanceDate.localeCompare(b.nextMaintenanceDate) * dir
        case 'name':
          return a.name.localeCompare(b.name) * dir
        case 'createdAt':
          return a.createdAt.localeCompare(b.createdAt) * dir
        default:
          return 0
      }
    })

    return result
  })()

  return (
    <CustomerContext.Provider
      value={{
        customers,
        filteredCustomers,
        isLoading,
        addCustomer,
        updateCustomer,
        deleteCustomer,
        updateNextMaintenance,
        refreshCustomers,
        filters,
        setFilters,
      }}
    >
      {children}
    </CustomerContext.Provider>
  )
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useCustomers(): CustomerContextValue {
  const ctx = useContext(CustomerContext)
  if (!ctx) {
    throw new Error('useCustomers must be used within a CustomerProvider')
  }
  return ctx
}
