import { v4 as uuidv4 } from 'uuid'
import type { Customer, CustomerFormValues } from '@/types/customer.types'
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
    const next = calculateNextMaintenanceDate(
      values.installationDate,
      values.maintenanceInterval
    )

    const customer: Customer = {
      id:                  uuidv4(),
      name:                values.name.trim(),
      phone:               values.phone.trim(),
      address:             values.address.trim(),
      serviceCategory:     values.serviceCategory,
      customCategory:      values.customCategory?.trim(),
      installationDate:    values.installationDate,
      maintenanceInterval: values.maintenanceInterval,
      nextMaintenanceDate: next,
      notes:               values.notes?.trim(),
      templateId:          values.templateId,
      maintenanceItems:    [],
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
    const interval = values.maintenanceInterval ?? existing.maintenanceInterval
    const installDate = values.installationDate ?? existing.installationDate
    const next = calculateNextMaintenanceDate(installDate, interval)

    const updated: Customer = {
      ...existing,
      ...values,
      id,
      nextMaintenanceDate: next,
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
  updateNextMaintenance(id: string, nextDate: string): boolean {
    const all   = readAll()
    const index = all.findIndex((c) => c.id === id)
    if (index === -1) return false

    all[index] = {
      ...all[index]!,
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
  getUpcoming(days: number = 7): Customer[] {
    return this.getAll().filter((c) => c.status === 'upcoming')
  },

  /** Seed sample data for first-time use */
  seed(): void {
    if (readAll().length > 0) return

    const today = todayISO()
    const samples: CustomerFormValues[] = [
      {
        name: 'Ahmed Mohamed',
        phone: '01012345678',
        address: '15 Tahrir St, Cairo',
        serviceCategory: 'water_filter',
        installationDate: '2025-04-18',
        maintenanceInterval: 3,
        notes: '5-stage RO system',
      },
      {
        name: 'Sara Ali',
        phone: '01198765432',
        address: '7 Nile Corniche, Giza',
        serviceCategory: 'air_conditioner',
        installationDate: '2025-01-10',
        maintenanceInterval: 6,
      },
      {
        name: 'Mohamed Hassan',
        phone: '01234567890',
        address: '22 Maadi Rd, Cairo',
        serviceCategory: 'water_filter',
        installationDate: '2024-12-01',
        maintenanceInterval: 3,
      },
    ]
    samples.forEach((s) => this.create(s))
  },
}
