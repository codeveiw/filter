import { useState, useEffect, useRef } from 'react'
import {
  MdNotifications,
  MdPalette,
  MdOutlineDoneAll,
  MdBackup,
  MdCloudDownload,
  MdCloudUpload,
  MdRefresh,
} from 'react-icons/md'

import { useTheme, useLanguage } from '@/hooks'
import { useCustomers } from '@/features/customers/hooks/useCustomers'

import { notificationService } from '@/services/notifications/notificationService'
import { backupService, type BackupData } from '@/services/backup/backupService'
import { templateRepository } from '@/services/database/templateRepository'
import { STORAGE_KEYS } from '@/constants/app.constants'
import { Card } from '@/components/ui/Card'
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
  const { customers } = useCustomers()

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
  const [toastMsg, setToastMsg] = useState<string | null>(null)
  const [isRestoreConfirmOpen, setIsRestoreConfirmOpen] = useState(false)
  const [backupToRestore, setBackupToRestore] = useState<BackupData | null>(null)
  const [isExporting, setIsExporting] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // ── Toast Handler ─────────────────────────────────────────────────────────
  const showToast = (msg: string) => {
    setToastMsg(msg)
    setTimeout(() => setToastMsg(null), 3000)
  }

  // ── Save Settings to localStorage ──────────────────────────────────────────
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings))
      notificationService.scheduleReminders(customers)
    } catch {
      // Offline safety
    }
  }, [settings, customers])

  const updateSetting = <K extends keyof AppSettings>(key: K, val: AppSettings[K]) => {
    setSettingsState((prev) => ({ ...prev, [key]: val }))
    showToast(t('save') + '!')
  }

  // ── Backup Handlers ───────────────────────────────────────────────────────
  const handleExportBackup = async () => {
    setIsExporting(true)
    try {
      await backupService.exportBackup()
      showToast(t('backupExported'))
    } catch (error) {
      showToast(t('backupError'))
    } finally {
      setIsExporting(false)
    }
  }

  const handleImportBackup = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    try {
      const backup = await backupService.importBackup(file)
      setBackupToRestore(backup)
      setIsRestoreConfirmOpen(true)
    } catch (error) {
      showToast(t('backupImportError'))
    }
    
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleRestoreBackup = async () => {
    if (!backupToRestore) return

    try {
      await backupService.restoreBackup(backupToRestore)
      showToast(t('backupRestored'))
    } catch (error) {
      showToast(t('backupRestoreError'))
    }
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
                {t('toggleDarkModeDesc')}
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
                {t('chooseLanguageDesc')}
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
                {t('notificationsDesc')}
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
                  style={{ colorScheme: theme === 'dark' ? 'dark' : 'light' }}
                  className="
                    w-full h-11 px-3 rounded-2xl text-sm font-medium
                    bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800
                    text-slate-800 dark:text-slate-900 focus:outline-none focus:border-primary-500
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
                  style={{ colorScheme: theme === 'dark' ? 'dark' : 'light' }}
                  className="
                    w-full h-11 px-3 rounded-2xl text-sm font-medium
                    bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800
                    text-slate-800 dark:text-slate-900 focus:outline-none focus:border-primary-500
                  "
                >
                  <option value={0}>{t('onDueDate')}</option>
                  <option value={1}>{t('dayBefore')}</option>
                  <option value={2}>{t('daysBefore', { count: 2 })}</option>
                  <option value={3}>{t('daysBefore', { count: 3 })}</option>
                  <option value={7}>{t('weekBefore')}</option>
                  <option value={-2}>{t('bothDays')}</option>
                </select>
              </div>
            </>
          )}
        </Card>
      </section>

      {/* ── SECTION: Backup & Restore ─────────────────────────────────────── */}
      <section>
        <SectionTitle icon={<MdBackup />} label={t('backupRestore')} />
        <Card padding="md" className="flex flex-col gap-3">
          {/* Export Backup */}
          <button
            onClick={handleExportBackup}
            disabled={isExporting}
            className="
              flex items-center gap-3 px-4 py-3 rounded-2xl
              bg-slate-50 dark:bg-slate-850
              border border-slate-100 dark:border-slate-800
              text-slate-700 dark:text-slate-900
              hover:bg-slate-100 dark:hover:bg-slate-800
              active:scale-98 transition-all duration-150
              disabled:opacity-50 disabled:cursor-not-allowed
            "
          >
            <MdCloudDownload className="text-xl text-primary-600 dark:text-primary-400" />
            <div className="flex-1 text-right">
              <p className="text-sm font-semibold">{t('exportBackup')}</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">{t('exportBackupDesc')}</p>
            </div>
          </button>

          {/* Import Backup */}
          <button
            onClick={() => fileInputRef.current?.click()}
            className="
              flex items-center gap-3 px-4 py-3 rounded-2xl
              bg-slate-50 dark:bg-slate-850
              border border-slate-100 dark:border-slate-800
              text-slate-700 dark:text-slate-900
              hover:bg-slate-100 dark:hover:bg-slate-800
              active:scale-98 transition-all duration-150
            "
          >
            <MdCloudUpload className="text-xl text-primary-600 dark:text-primary-400" />
            <div className="flex-1 text-right">
              <p className="text-sm font-semibold">{t('importBackup')}</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">{t('importBackupDesc')}</p>
            </div>
          </button>

          {/* Reset Templates */}
          <button
            onClick={() => {
              templateRepository.resetDefaults()
              showToast('تم إعادة تعيين القوالب الافتراضية')
              window.location.reload()
            }}
            className="
              flex items-center gap-3 px-4 py-3 rounded-2xl
              bg-slate-50 dark:bg-slate-850
              border border-slate-100 dark:border-slate-800
              text-slate-700 dark:text-slate-900
              hover:bg-slate-100 dark:hover:bg-slate-800
              active:scale-98 transition-all duration-150
            "
          >
            <MdRefresh className="text-xl text-primary-600 dark:text-primary-400" />
            <div className="flex-1 text-right">
              <p className="text-sm font-semibold">إعادة تعيين القوالب الافتراضية</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">فلتر 5 مراحل و 7 مراحل</p>
            </div>
          </button>
          
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleImportBackup}
            className="hidden"
          />
        </Card>
      </section>

      {/* ── Restore Confirmation Dialog ───────────────────────────────────── */}
      <ConfirmDialog
        isOpen={isRestoreConfirmOpen}
        onClose={() => {
          setIsRestoreConfirmOpen(false)
          setBackupToRestore(null)
        }}
        onConfirm={handleRestoreBackup}
        title={t('restoreBackupConfirmTitle')}
        message={backupToRestore 
          ? `${t('restoreBackupWarning')}\n\n${t('backupDate')}: ${new Date(backupToRestore.backupDate).toLocaleDateString()}\n${t('version')}: ${backupToRestore.version}\n${t('customersCount')}: ${backupToRestore.metadata.customerCount}\n${t('templatesCount')}: ${backupToRestore.metadata.templateCount}\n${t('maintenanceRecordsCount')}: ${backupToRestore.metadata.maintenanceRecordCount}`
          : t('restoreBackupConfirmMsg')
        }
        confirmLabel={t('restoreBackup')}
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
