import { useMemo } from 'react'
import { useCustomers } from '@/features/customers/hooks/useCustomers'
import { maintenanceRepository } from '@/services/database/maintenanceRepository'
import type { CustomerStats } from '@/types/customer.types'
import type { Customer } from '@/types/customer.types'

// ─── Types ────────────────────────────────────────────────────────────────────

interface DashboardData {
  stats:           CustomerStats
  recentCustomers: Customer[]
  dueTodayList:    Customer[]
  overdueList:     Customer[]
  totalRevenue:    number
  isLoading:       boolean
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

/**
 * useDashboardStats — derives all dashboard metrics from the customer list.
 *
 * Uses useMemo to avoid re-computing on every render.
 * Only recalculates when the `customers` array changes.
 */
export function useDashboardStats(): DashboardData {
  const { customers, isLoading } = useCustomers()

  const stats = useMemo<CustomerStats>(() => ({
    total:             customers.length,
    maintenanceToday:  customers.filter((c) => c.status === 'due_today').length,
    upcomingIn7Days:   customers.filter((c) => c.status === 'upcoming').length,
    overdue:           customers.filter((c) => c.status === 'overdue').length,
  }), [customers])

  const totalRevenue = useMemo(() => {
    // We only re-calculate when customer loads/updates (as a proxy for global updates)
    // Or we can just read it on every call since localStorage is synchronous and fast
    const records = maintenanceRepository.getAll()
    return records.reduce((sum, r) => sum + (r.amount || 0), 0)
  }, [customers])

  const recentCustomers = useMemo(
    () =>
      [...customers]
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, 5),
    [customers]
  )

  const dueTodayList = useMemo(
    () => customers.filter((c) => c.status === 'due_today'),
    [customers]
  )

  const overdueList = useMemo(
    () =>
      customers
        .filter((c) => c.status === 'overdue')
        .sort((a, b) => a.nextMaintenanceDate.localeCompare(b.nextMaintenanceDate)),
    [customers]
  )

  return { stats, recentCustomers, dueTodayList, overdueList, totalRevenue, isLoading }
}
