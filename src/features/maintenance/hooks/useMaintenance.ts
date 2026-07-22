import { useState, useCallback, useEffect } from 'react'
import type { MaintenanceRecord } from '@/types/maintenance.types'
import { maintenanceRepository } from '@/services/database/maintenanceRepository'
import { customerRepository } from '@/services/database/customerRepository'
import { useCustomers } from '@/features/customers/hooks/useCustomers'
import { calculateNextMaintenanceDate } from '@/utils/dateUtils'

/**
 * useMaintenance — Hook to manage maintenance history logs.
 *
 * Integrates directly with customer status updates in the CustomerContext.
 */
export function useMaintenance(customerId?: string) {
  const { updateNextMaintenance, customers } = useCustomers()
  const [records, setRecords] = useState<MaintenanceRecord[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const loadRecords = useCallback(() => {
    setIsLoading(true)
    if (customerId) {
      setRecords(maintenanceRepository.getByCustomerId(customerId))
    } else {
      setRecords(maintenanceRepository.getAll())
    }
    setIsLoading(false)
  }, [customerId])

  useEffect(() => {
    loadRecords()
  }, [loadRecords])

  // Complete maintenance check-off
  const completeMaintenance = useCallback(
    (
      targetCustomerId: string,
      values: {
        completedAt: string
        notes?: string
        itemsSnapshot: MaintenanceRecord['itemsSnapshot']
        amount?: number
      }
    ) => {
      const customer = customers.find((c) => c.id === targetCustomerId)
      if (!customer) throw new Error('Customer not found')

      // 1. Update customer next date and item specific intervals
      updateNextMaintenance(targetCustomerId, values.completedAt, values.itemsSnapshot)

      // Fetch the updated customer so we get the correct recalculated overall next date
      const updatedCustomer = customerRepository.getById(targetCustomerId)
      const nextDate = updatedCustomer
        ? updatedCustomer.nextMaintenanceDate
        : calculateNextMaintenanceDate(values.completedAt, customer.maintenanceInterval)

      // 2. Create maintenance log
      const record = maintenanceRepository.create({
        customerId: targetCustomerId,
        completedAt: values.completedAt,
        nextMaintenanceDate: nextDate,
        itemsSnapshot: values.itemsSnapshot,
        notes: values.notes,
        amount: values.amount,
      })

      // 3. Refresh local state
      loadRecords()

      return record
    },
    [customers, updateNextMaintenance, loadRecords]
  )

  // Delete log
  const deleteRecord = useCallback(
    (id: string) => {
      const deleted = maintenanceRepository.delete(id)
      if (deleted) {
        loadRecords()
      }
      return deleted
    },
    [loadRecords]
  )

  return {
    records,
    isLoading,
    completeMaintenance,
    deleteRecord,
    refreshRecords: loadRecords,
  }
}
