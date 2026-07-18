import { Capacitor } from '@capacitor/core'
import { LocalNotifications } from '@capacitor/local-notifications'
import type { Customer } from '@/types/customer.types'
import { STORAGE_KEYS } from '@/constants/app.constants'

interface AppSettings {
  enableNotifications: boolean
  reminderTime: string // e.g. "09:00"
  reminderDaysBefore: number // e.g. 0 (same day), 1 (day before)
}

const DEFAULT_SETTINGS: AppSettings = {
  enableNotifications: true,
  reminderTime: '09:00',
  reminderDaysBefore: 0,
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS)
    return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS
  } catch {
    return DEFAULT_SETTINGS
  }
}

// ─── Service ─────────────────────────────────────────────────────────────────

export const notificationService = {
  /** Request permission from user */
  async requestPermission(): Promise<boolean> {
    if (!Capacitor.isNativePlatform()) {
      console.log('[NotificationService] Permissions: Mocked grant on web.')
      return true
    }

    try {
      const check = await LocalNotifications.checkPermissions()
      if (check.display === 'granted') return true

      const request = await LocalNotifications.requestPermissions()
      return request.display === 'granted'
    } catch (e) {
      console.error('[NotificationService] Failed to request permissions:', e)
      return false
    }
  },

  /** Schedule notification reminders for all upcoming due customers */
  async scheduleReminders(customers: Customer[]): Promise<void> {
    const settings = getSettings()
    if (!settings.enableNotifications) {
      await this.cancelAll()
      return
    }

    const hasPermission = await this.requestPermission()
    if (!hasPermission) return

    await this.cancelAll() // Clear old schedules

    if (!Capacitor.isNativePlatform()) {
      console.log('[NotificationService] Reminders scheduling: Mocked on web.')
      return
    }

    try {
      const now = new Date()
      const notifications = []

      // Filters to upcoming / due visits only
      const targetCustomers = customers
        .filter((c) => c.status === 'upcoming' || c.status === 'due_today' || c.status === 'active')
        .slice(0, 50) // Capacitor limits local notifications to 64 maximum

      for (let i = 0; i < targetCustomers.length; i++) {
        const customer = targetCustomers[i]!
        const nextDateStr = customer.nextMaintenanceDate // "YYYY-MM-DD"
        
        // Parse custom reminder date
        const reminderDate = new Date(nextDateStr)
        reminderDate.setDate(reminderDate.getDate() - settings.reminderDaysBefore)
        
        const [hours, minutes] = settings.reminderTime.split(':').map(Number)
        reminderDate.setHours(hours ?? 9, minutes ?? 0, 0, 0)

        // Only schedule if reminder is in the future
        if (reminderDate > now) {
          notifications.push({
            id: i + 1,
            title: 'Maintenance Due Today! 🛠️',
            body: `${customer.name} is due for their service today. Contact: ${customer.phone}`,
            schedule: { at: reminderDate },
            sound: 'default',
            extra: { customerId: customer.id },
          })
        }
      }

      if (notifications.length > 0) {
        await LocalNotifications.schedule({ notifications })
        console.log(`[NotificationService] Scheduled ${notifications.length} reminders.`)
      }
    } catch (e) {
      console.error('[NotificationService] Failed to schedule reminders:', e)
    }
  },

  /** Cancel all scheduled notifications */
  async cancelAll(): Promise<void> {
    if (!Capacitor.isNativePlatform()) return
    try {
      const pending = await LocalNotifications.getPending()
      if (pending.notifications.length > 0) {
        await LocalNotifications.cancel(pending)
        console.log('[NotificationService] Cancelled all pending notifications.')
      }
    } catch (e) {
      console.error('[NotificationService] Failed to cancel notifications:', e)
    }
  },
}
