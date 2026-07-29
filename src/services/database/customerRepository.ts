import { v4 as uuidv4 } from 'uuid'
import type { Customer, CustomerFormValues } from '@/types/customer.types'
import type { MaintenanceItem } from '@/types/maintenance.types'
import { templateRepository } from '@/services/database/templateRepository'
import { STORAGE_KEYS } from '@/constants/app.constants'
import {
  calculateNextMaintenanceDate,
  deriveCustomerStatus,
  todayISO,
} from '@/utils/dateUtils'

// ─── Helpers ─────────────────────────────────────────────────────────────────

function readAll(): Customer[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOMERS)
    return raw ? (JSON.parse(raw) as Customer[]) : []
  } catch {
    return []
  }
}

function writeAll(customers: Customer[]): void {
  localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(customers))
}

/**
 * Re-derives the status of every customer each time we read.
 * This keeps statuses fresh without a background job.
 */
function withFreshStatus(customers: Customer[]): Customer[] {
  return customers.map((c) => ({
    ...c,
    status: deriveCustomerStatus(c.nextMaintenanceDate),
  }))
}

// ─── Repository ───────────────────────────────────────────────────────────────

export const customerRepository = {

  /** Return all customers with fresh status derived from today's date */
  getAll(): Customer[] {
    return withFreshStatus(readAll())
  },

  /** Return one customer by ID, or null */
  getById(id: string): Customer | null {
    const all = readAll()
    const found = all.find((c) => c.id === id)
    return found ? { ...found, status: deriveCustomerStatus(found.nextMaintenanceDate) } : null
  },

  /** Create a new customer from form values */
  create(values: CustomerFormValues): Customer {
    const now  = new Date().toISOString()
    const template = values.templateId ? templateRepository.getById(values.templateId) : null
    
    let itemsSnapshot = undefined
    const installationDate = values.installationDate || todayISO()
    let next = calculateNextMaintenanceDate(
      installationDate,
      values.templateId && template ? template.defaultMaintenanceInterval : values.maintenanceInterval
    )

    if (template) {
      const customItems = values.customItems || []
      const mappedItems = template.items.map((item) => {
        // Check if user provided a custom date for this item in the form
        const formItem = customItems.find((ci) => ci.id === item.id)
        
        let nextReplacementDate: string
        let lastReplacedDate: string = installationDate

        if (formItem && !formItem.enabled) {
          // Disabled: no next date
          nextReplacementDate = ''
        } else if (formItem?.nextReplacementDate) {
          // User set a manual date
          nextReplacementDate = formItem.nextReplacementDate
        } else {
          // Auto-calculate from installation date
          const interval = item.replacementIntervalMonths ?? template.defaultMaintenanceInterval
          nextReplacementDate = calculateNextMaintenanceDate(installationDate, interval)
        }

        return {
          ...item,
          lastReplacedDate,
          nextReplacementDate,
        }
      })
      itemsSnapshot = {
        ...template,
        items: mappedItems,
      }
      // Next overall date = earliest non-empty item date
      const activeDates = mappedItems
        .map(item => item.nextReplacementDate)
        .filter(d => d && d.length > 0)
      if (activeDates.length > 0) {
        activeDates.sort()
        next = activeDates[0]!
      }
    }

    const customer: Customer = {
      id:                  uuidv4(),
      name:                values.name.trim(),
      phone:               values.phone.trim(),
      address:             values.address.trim(),
      serviceCategory:     values.serviceCategory,
      customCategory:      values.customCategory?.trim(),
      installationDate:    installationDate,
      maintenanceInterval: values.templateId && template ? template.defaultMaintenanceInterval : values.maintenanceInterval,
      maintenancePrice:    values.maintenancePrice ?? 0,
      paidAmount:          values.paidAmount ?? 0,
      remainingAmount:     values.remainingAmount ?? 0,
      nextMaintenanceDate: next,
      templateId:         template?.id,
      templateName:       template?.name,
      templateCategory:   template?.category,
      templateSnapshot:   itemsSnapshot,
      notes:               values.notes?.trim(),
      status:              deriveCustomerStatus(next),
      createdAt:           now,
      updatedAt:           now,
    }

    const all = readAll()
    writeAll([...all, customer])
    return customer
  },

  /** Update an existing customer */
  update(id: string, values: Partial<CustomerFormValues>): Customer | null {
    const all     = readAll()
    const index   = all.findIndex((c) => c.id === id)
    if (index === -1) return null

    const existing = all[index]!
    const template = values.templateId !== undefined
      ? (values.templateId ? templateRepository.getById(values.templateId) : null)
      : undefined

    let itemsSnapshot = existing.templateSnapshot
    let interval = values.maintenanceInterval ?? existing.maintenanceInterval
    const installDate = values.installationDate ?? existing.installationDate
    let next = calculateNextMaintenanceDate(installDate, interval)

    if (values.templateId !== undefined) {
      if (template) {
        const mappedItems = template.items.map((item) => {
          const itemInterval = item.replacementIntervalMonths ?? template.defaultMaintenanceInterval
          const itemNext = calculateNextMaintenanceDate(installDate, itemInterval)
          return {
            ...item,
            lastReplacedDate: installDate,
            nextReplacementDate: itemNext,
          }
        })
        itemsSnapshot = {
          ...template,
          items: mappedItems,
        }
        interval = template.defaultMaintenanceInterval
        if (mappedItems.length > 0) {
          const nextDates = mappedItems.map(item => item.nextReplacementDate)
          nextDates.sort()
          next = nextDates[0]!
        }
      } else {
        itemsSnapshot = undefined
      }
    } else if (existing.templateSnapshot && values.installationDate !== undefined) {
      // If installation date changed, update all items' replacement dates based on new installation date
      const mappedItems = existing.templateSnapshot.items.map((item) => {
        const itemInterval = item.replacementIntervalMonths ?? existing.templateSnapshot!.defaultMaintenanceInterval
        const itemNext = calculateNextMaintenanceDate(installDate, itemInterval)
        return {
          ...item,
          lastReplacedDate: installDate,
          nextReplacementDate: itemNext,
        }
      })
      itemsSnapshot = {
        ...existing.templateSnapshot,
        items: mappedItems,
      }
      if (mappedItems.length > 0) {
        const nextDates = mappedItems.map(item => item.nextReplacementDate)
        nextDates.sort()
        next = nextDates[0]!
      }
    } else if (existing.templateSnapshot) {
      const nextDates = existing.templateSnapshot.items.map(item => item.nextReplacementDate ?? next)
      if (nextDates.length > 0) {
        nextDates.sort()
        next = nextDates[0]!
      }
    }

    // If template is being set and user provided custom item dates, use them
    if (values.templateId !== undefined && template && values.customItems?.length) {
      const mappedItems = template.items.map((item) => {
        const formItem = values.customItems!.find((ci) => ci.id === item.id)
        let nextReplacementDate: string
        let lastReplacedDate = installDate

        if (formItem && !formItem.enabled) {
          nextReplacementDate = ''
        } else if (formItem?.nextReplacementDate) {
          nextReplacementDate = formItem.nextReplacementDate
        } else {
          const interval = item.replacementIntervalMonths ?? template.defaultMaintenanceInterval
          nextReplacementDate = calculateNextMaintenanceDate(installDate, interval)
        }
        return { ...item, lastReplacedDate, nextReplacementDate }
      })
      itemsSnapshot = { ...template, items: mappedItems }
      const activeDates = mappedItems.map(i => i.nextReplacementDate).filter(d => d && d.length > 0)
      if (activeDates.length > 0) {
        activeDates.sort()
        next = activeDates[0]!
      }
    }

    // Extract customItems so it doesn't bleed into the Customer entity
    const { customItems: _ci, ...restValues } = values

    const updated: Customer = {
      ...existing,
      ...restValues,
      id,
      maintenanceInterval: interval,
      nextMaintenanceDate: next,
      templateId:       values.templateId !== undefined ? (values.templateId || undefined) : existing.templateId,
      templateName:     values.templateId === undefined ? existing.templateName : (template?.name || undefined),
      templateCategory: values.templateId === undefined ? existing.templateCategory : (template?.category || undefined),
      templateSnapshot: itemsSnapshot,
      status:    deriveCustomerStatus(next),
      updatedAt: new Date().toISOString(),
    }

    all[index] = updated
    writeAll(all)
    return updated
  },

  /** Delete a customer by ID */
  delete(id: string): boolean {
    const all     = readAll()
    const filtered = all.filter((c) => c.id !== id)
    if (filtered.length === all.length) return false
    writeAll(filtered)
    return true
  },

  /** Update only the next maintenance date (called after completing maintenance) */
  updateNextMaintenance(
    id: string,
    completedAt: string,
    itemsSnapshot?: MaintenanceItem[]
  ): boolean {
    const all   = readAll()
    const index = all.findIndex((c) => c.id === id)
    if (index === -1) return false

    const customer = all[index]!
    let nextDate = calculateNextMaintenanceDate(completedAt, customer.maintenanceInterval)

    if (customer.templateSnapshot && itemsSnapshot) {
      // Find which items are checked
      const checkedIds = new Set(
        itemsSnapshot.filter((item) => item.checked).map((item) => item.id)
      )

      const updatedItems = customer.templateSnapshot.items.map((item) => {
        if (checkedIds.has(item.id)) {
          const interval = item.replacementIntervalMonths ?? customer.templateSnapshot!.defaultMaintenanceInterval ?? customer.maintenanceInterval
          const itemNext = calculateNextMaintenanceDate(completedAt, interval)
          return {
            ...item,
            lastReplacedDate: completedAt,
            nextReplacementDate: itemNext,
          }
        }
        return item
      })

      customer.templateSnapshot = {
        ...customer.templateSnapshot,
        items: updatedItems,
      }

      if (updatedItems.length > 0) {
        const nextDates = updatedItems.map((item) => item.nextReplacementDate ?? nextDate)
        nextDates.sort()
        nextDate = nextDates[0]!
      }
    }

    all[index] = {
      ...customer,
      nextMaintenanceDate: nextDate,
      status:    deriveCustomerStatus(nextDate),
      updatedAt: new Date().toISOString(),
    }
    writeAll(all)
    return true
  },

  /** Get customers with maintenance due today */
  getDueToday(): Customer[] {
    return this.getAll().filter((c) => c.status === 'due_today')
  },

  /** Get overdue customers */
  getOverdue(): Customer[] {
    return this.getAll().filter((c) => c.status === 'overdue')
  },

  /** Get customers with upcoming maintenance in N days */
  getUpcoming(_days: number = 7): Customer[] {
    return this.getAll().filter((c) => c.status === 'upcoming')
  },
}
