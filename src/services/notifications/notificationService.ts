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

function getLanguage(): string {
  try {
    return localStorage.getItem('filterpro_language') ?? 'en'
  } catch {
    return 'en'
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
        .slice(0, 25) // Max 50 notifications total (up to 25 customers with 2 notifications each)

      const lang = getLanguage()
      const isAr = lang === 'ar'

      for (let i = 0; i < targetCustomers.length; i++) {
        const customer = targetCustomers[i]!
        const nextDateStr = customer.nextMaintenanceDate // "YYYY-MM-DD"
        
        // Determine offsets to schedule
        const offsets = settings.reminderDaysBefore === -2 ? [2, 0] : [settings.reminderDaysBefore]
        const [hours, minutes] = settings.reminderTime.split(':').map(Number)

        for (let idx = 0; idx < offsets.length; idx++) {
          const offset = offsets[idx]!
          const reminderDate = new Date(nextDateStr)
          reminderDate.setDate(reminderDate.getDate() - offset)
          reminderDate.setHours(hours ?? 9, minutes ?? 0, 0, 0)

          // Only schedule if reminder is in the future
          if (reminderDate > now) {
            const isDueToday = offset === 0
            
            const title = isDueToday 
              ? (isAr ? 'موعد الصيانة اليوم! 🛠️' : 'Maintenance Due Today! 🛠️')
              : (isAr ? 'صيانة قادمة بعد يومين! 🛠️' : 'Upcoming Maintenance in 2 Days! 🛠️')

            const body = isDueToday
              ? (isAr 
                  ? `العميل ${customer.name} مستحق للصيانة اليوم. هاتف: ${customer.phone}` 
                  : `${customer.name} is due for their service today. Contact: ${customer.phone}`)
              : (isAr
                  ? `العميل ${customer.name} مستحق للصيانة بعد يومين. هاتف: ${customer.phone}`
                  : `${customer.name} is due for service in 2 days. Contact: ${customer.phone}`)

            notifications.push({
              id: (i * 2) + idx + 1,
              title,
              body,
              schedule: { at: reminderDate },
              sound: 'beep', // Use the beep sound
              extra: { customerId: customer.id },
            })
          }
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

  /** Setup listeners for when a notification is tapped */
  async setupListeners(navigate: (path: string) => void): Promise<void> {
    if (!Capacitor.isNativePlatform()) return

    try {
      await LocalNotifications.addListener('localNotificationActionPerformed', (action) => {
        console.log('[NotificationService] Notification action performed', action)
        const customerId = action.notification.extra?.customerId
        if (customerId) {
          navigate(`/customers/${customerId}`)
        }
      })
    } catch (e) {
      console.error('[NotificationService] Failed to setup listeners:', e)
    }
  },
}
