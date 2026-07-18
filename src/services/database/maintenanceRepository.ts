import { v4 as uuidv4 } from 'uuid'
import type { MaintenanceRecord } from '@/types/maintenance.types'
import { STORAGE_KEYS } from '@/constants/app.constants'

// ─── Helpers ─────────────────────────────────────────────────────────────────

function readAll(): MaintenanceRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.MAINTENANCE_RECORDS)
    return raw ? (JSON.parse(raw) as MaintenanceRecord[]) : []
  } catch {
    return []
  }
}

function writeAll(records: MaintenanceRecord[]): void {
  localStorage.setItem(STORAGE_KEYS.MAINTENANCE_RECORDS, JSON.stringify(records))
}

// ─── Repository ───────────────────────────────────────────────────────────────

export const maintenanceRepository = {
  /** Get all logs */
  getAll(): MaintenanceRecord[] {
    return readAll().sort((a, b) => b.completedAt.localeCompare(a.completedAt))
  },

  /** Get logs for a specific customer */
  getByCustomerId(customerId: string): MaintenanceRecord[] {
    return readAll()
      .filter((r) => r.customerId === customerId)
      .sort((a, b) => b.completedAt.localeCompare(a.completedAt))
  },

  /** Add a completed maintenance log */
  create(record: Omit<MaintenanceRecord, 'id'>): MaintenanceRecord {
    const newRecord: MaintenanceRecord = {
      ...record,
      id: uuidv4(),
    }
    const all = readAll()
    writeAll([...all, newRecord])
    return newRecord
  },

  /** Delete a specific log */
  delete(id: string): boolean {
    const all = readAll()
    const filtered = all.filter((r) => r.id !== id)
    if (filtered.length === all.length) return false
    writeAll(filtered)
    return true
  },

  /** Clean up logs when a customer is deleted */
  deleteByCustomerId(customerId: string): void {
    const all = readAll()
    const filtered = all.filter((r) => r.customerId !== customerId)
    writeAll(filtered)
  },
}
