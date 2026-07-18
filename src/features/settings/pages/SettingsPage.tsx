import { useState, useEffect } from 'react'
import {
  MdNotifications,
  MdPalette,
  MdRestore,
  MdDeleteForever,
  MdOutlineDoneAll,
} from 'react-icons/md'

import { useTheme, useLanguage } from '@/hooks'
import { useCustomers } from '@/features/customers/hooks/useCustomers'
import { useTemplates } from '@/features/templates/hooks/useTemplates'
import { customerRepository } from '@/services/database/customerRepository'
import { templateRepository } from '@/services/database/templateRepository'
import { maintenanceRepository } from '@/services/database/maintenanceRepository'
import { notificationService } from '@/services/notifications/notificationService'
import { STORAGE_KEYS } from '@/constants/app.constants'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'

interface AppSettings {
  enableNotifications: boolean
  reminderTime: string
  reminderDaysBefore: number
}

const DEFAULT_SETTINGS: AppSettings = {
  enableNotifications: true,
  reminderTime: '09:00',
  reminderDaysBefore: 0,
}

export default function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const { language, setLanguage, t } = useLanguage()
  const { refreshCustomers } = useCustomers()
  const { templates } = useTemplates()

  // ── Settings Local State ──────────────────────────────────────────────────
  const [settings, setSettingsState] = useState<AppSettings>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.SETTINGS)
      return stored ? { ...DEFAULT_SETTINGS, ...JSON.parse(stored) } : DEFAULT_SETTINGS
    } catch {
      return DEFAULT_SETTINGS
    }
  })

  // ── Confirm Dialog States ──────────────────────────────────────────────────
  const [isWipeOpen, setIsWipeOpen] = useState(false)
  const [isSeedOpen, setIsSeedOpen] = useState(false)
  const [toastMsg, setToastMsg] = useState<string | null>(null)

  // ── Toast Handler ─────────────────────────────────────────────────────────
  const showToast = (msg: string) => {
    setToastMsg(msg)
    setTimeout(() => setToastMsg(null), 3000)
  }

  // ── Save Settings to localStorage ──────────────────────────────────────────
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings))
    } catch {
      // Offline safety
    }
  }, [settings])

  const updateSetting = <K extends keyof AppSettings>(key: K, val: AppSettings[K]) => {
    setSettingsState((prev) => ({ ...prev, [key]: val }))
    showToast(t('save') + '!')
  }

  // ── DB Actions ────────────────────────────────────────────────────────────
  const handleWipeData = () => {
    // Clear all data
    localStorage.removeItem(STORAGE_KEYS.CUSTOMERS)
    localStorage.removeItem(STORAGE_KEYS.TEMPLATES)
    localStorage.removeItem(STORAGE_KEYS.MAINTENANCE_RECORDS)
    
    // Refresh application contexts
    refreshCustomers()
    notificationService.cancelAll()

    setIsWipeOpen(false)
    showToast(language === 'ar' ? 'تم مسح جميع سجلات قاعدة البيانات!' : 'All database records cleared!')
    // Force reload window to cleanly reset all state providers
    setTimeout(() => window.location.reload(), 500)
  }

  const handleSeedData = () => {
    // Clear first to avoid duplicates
    localStorage.removeItem(STORAGE_KEYS.CUSTOMERS)
    localStorage.removeItem(STORAGE_KEYS.TEMPLATES)
    localStorage.removeItem(STORAGE_KEYS.MAINTENANCE_RECORDS)

    // Seed repositories
    templateRepository.seed()
    customerRepository.seed()

    // Refresh context data
    refreshCustomers()

    // Sync notification reminders
    notificationService.scheduleReminders(customerRepository.getAll())

    setIsSeedOpen(false)
    showToast(language === 'ar' ? 'تم إعادة تعيين قاعدة البيانات وإدخال عينات البيانات!' : 'Database reset with sample records!')
    setTimeout(() => window.location.reload(), 500)
  }

  return (
    <div className="flex flex-col gap-5 pb-20 animate-fade-in">
      {/* Toast Alert */}
      {toastMsg && (
        <div className="fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom)+1.5rem)] left-1/2 -translate-x-1/2 z-50 bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 rounded-full shadow-lg border border-slate-700/50 flex items-center gap-2 animate-scale-in">
          <MdOutlineDoneAll className="text-primary-400 text-sm" />
          {toastMsg}
        </div>
      )}

      {/* ── SECTION: Display Theme & Language ──────────────────────────────── */}
      <section>
        <SectionTitle icon={<MdPalette />} label={t('themeDesign')} />
        <Card padding="md" className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-800 dark:text-white">{t('darkMode')}</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                {language === 'ar' ? 'تفعيل مظهر التطبيق الداكن' : 'Toggle dark styling override'}
              </p>
            </div>
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle dark mode theme"
              className={[
                'w-12 h-7 rounded-full transition-all duration-300 flex items-center p-0.5',
                theme === 'dark' ? 'bg-primary-600 justify-end' : 'bg-slate-200 dark:bg-slate-850 justify-start',
              ].join(' ')}
            >
              <span className="w-6 h-6 rounded-full bg-white shadow-md transition-all duration-300" />
            </button>
          </div>

          {/* Language Switcher */}
          <div className="flex items-center justify-between border-t border-slate-50 dark:border-slate-800/80 pt-4">
            <div>
              <p className="text-sm font-semibold text-slate-800 dark:text-white">
                {t('language')}
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                {language === 'ar' ? 'اختر لغة واجهة التطبيق' : 'Choose app interface language'}
              </p>
            </div>
            <div className="flex bg-slate-50 dark:bg-slate-850 p-1 rounded-2xl border border-slate-100 dark:border-slate-800 shrink-0">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={[
                  'text-xs font-semibold px-3 py-1.5 rounded-xl transition-all',
                  language === 'en'
                    ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                ].join(' ')}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('ar')}
                className={[
                  'text-xs font-semibold px-3 py-1.5 rounded-xl transition-all',
                  language === 'ar'
                    ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                ].join(' ')}
              >
                العربية
              </button>
            </div>
          </div>
        </Card>
      </section>

      {/* ── SECTION: Reminder Preferences ─────────────────────────────────── */}
      <section>
        <SectionTitle icon={<MdNotifications />} label={t('enableNotifications')} />
        <Card padding="md" className="flex flex-col gap-4">
          {/* Notification switch toggle */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-800 dark:text-white">{t('enableNotifications')}</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                {language === 'ar' ? 'تنبيهي عندما تحتاج الفلاتر أو الأجهزة إلى صيانة' : 'Alert me when filters need service'}
              </p>
            </div>
            <button
              onClick={() => updateSetting('enableNotifications', !settings.enableNotifications)}
              aria-label="Toggle notifications reminders setting"
              className={[
                'w-12 h-7 rounded-full transition-all duration-300 flex items-center p-0.5',
                settings.enableNotifications ? 'bg-primary-600 justify-end' : 'bg-slate-200 dark:bg-slate-850 justify-start',
              ].join(' ')}
            >
              <span className="w-6 h-6 rounded-full bg-white shadow-md transition-all duration-300" />
            </button>
          </div>

          {settings.enableNotifications && (
            <>
              {/* Notification hour picker */}
              <div className="flex flex-col gap-1 border-t border-slate-50 dark:border-slate-800/80 pt-3">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t('reminderTime')}
                </label>
                <input
                  type="time"
                  value={settings.reminderTime}
                  onChange={(e) => updateSetting('reminderTime', e.target.value)}
                  className="
                    w-full h-11 px-3 rounded-2xl text-sm font-medium
                    bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800
                    text-slate-800 dark:text-white focus:outline-none focus:border-primary-500
                  "
                />
              </div>

              {/* Offset days before selector */}
              <div className="flex flex-col gap-1 border-t border-slate-50 dark:border-slate-800/80 pt-3">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t('notificationOffset')}
                </label>
                <select
                  value={settings.reminderDaysBefore}
                  onChange={(e) => updateSetting('reminderDaysBefore', Number(e.target.value))}
                  className="
                    w-full h-11 px-3 rounded-2xl text-sm font-medium
                    bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800
                    text-slate-800 dark:text-white focus:outline-none focus:border-primary-500
                  "
                >
                  <option value={0}>{t('onDueDate')}</option>
                  <option value={1}>{t('dayBefore')}</option>
                  <option value={2}>{t('daysBefore', { count: 2 })}</option>
                  <option value={3}>{t('daysBefore', { count: 3 })}</option>
                  <option value={7}>{t('weekBefore')}</option>
                </select>
              </div>
            </>
          )}
        </Card>
      </section>

      {/* ── SECTION: Database Maintenance ─────────────────────────────── */}
      <section>
        <SectionTitle icon={<MdRestore />} label={t('dbMaintenance')} />
        <Card padding="md" className="flex flex-col gap-3">
          {/* Seed samples */}
          <Button
            variant="outline"
            fullWidth
            onClick={() => setIsSeedOpen(true)}
            leftIcon={<MdRestore className="text-xl" />}
          >
            {t('resetData')}
          </Button>

          {/* Wipe Database */}
          <Button
            variant="ghost"
            fullWidth
            onClick={() => setIsWipeOpen(true)}
            leftIcon={<MdDeleteForever className="text-xl" />}
            className="text-danger-600 dark:text-danger-400 hover:bg-danger-50 dark:hover:bg-red-900/10"
          >
            {t('wipeData')}
          </Button>
        </Card>
      </section>

      {/* ── Wipe Confirmation Dialog ───────────────────────────────────── */}
      <ConfirmDialog
        isOpen={isWipeOpen}
        onClose={() => setIsWipeOpen(false)}
        onConfirm={handleWipeData}
        title={t('wipeConfirmTitle')}
        message={t('wipeConfirmMsg')}
        confirmLabel={t('wipeData')}
        variant="danger"
      />

      {/* ── Seed Confirmation Dialog ───────────────────────────────────── */}
      <ConfirmDialog
        isOpen={isSeedOpen}
        onClose={() => setIsSeedOpen(false)}
        onConfirm={handleSeedData}
        title={t('seedConfirmTitle')}
        message={t('seedConfirmMsg')}
        confirmLabel={t('resetData')}
        variant="danger"
      />
    </div>
  )
}

// ─── Section title helper ─────────────────────────────────────────────────────

function SectionTitle({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 mb-3.5 px-1">
      <span className="text-slate-400 dark:text-slate-500 text-lg shrink-0">{icon}</span>
      <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
        {label}
      </h3>
    </div>
  )
}
