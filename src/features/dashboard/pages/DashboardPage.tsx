import { useNavigate } from 'react-router'
import { format } from 'date-fns'
import { ar } from 'date-fns/locale'
import {
  MdPeople,
  MdToday,
  MdUpcoming,
  MdWarning,
} from 'react-icons/md'

import { useDashboardStats }       from '../hooks/useDashboardStats'
import { StatsCard }               from '../components/StatsCard'
import { RecentCustomers }         from '../components/RecentCustomers'
import { AlertBanner }             from '../components/AlertBanner'
import { FloatingActionButton }    from '../components/FloatingActionButton'
import { LoadingSpinner }          from '@/components/ui/LoadingSpinner'
import { ROUTES }                  from '@/routes/routes.constants'
import { useLanguage }             from '@/hooks/useLanguage'

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * DashboardPage — the home screen of the app.
 *
 * Layout (top → bottom):
 *  1. Greeting header with today's date
 *  2. Alert banners (due today + overdue) — hidden when empty
 *  3. 2×2 Stats grid (total, today, upcoming, overdue)
 *  4. Recent customers list
 *  5. FAB (+ Add Customer) — fixed position
 */
export default function DashboardPage() {
  const navigate = useNavigate()
  const { t, language } = useLanguage()
  const { stats, recentCustomers, dueTodayList, overdueList, isLoading } =
    useDashboardStats()

  if (isLoading) {
    return <LoadingSpinner centered size="lg" label={t('loadingDashboard')} />
  }

  const today      = new Date()
  const isAr       = language === 'ar'
  const dayName    = format(today, 'EEEE', isAr ? { locale: ar } : undefined)
  const dateStr    = format(today, 'MMM d, yyyy', isAr ? { locale: ar } : undefined)

  const greeting   = getGreeting(today, t)

  const scheduleText = stats.total === 0
    ? t('welcomeMessage')
    : stats.maintenanceToday === 0
      ? t('scheduleTodayZero')
      : stats.maintenanceToday === 1
        ? t('scheduleTodaySingle')
        : t('scheduleTodayPlural', { count: stats.maintenanceToday })

  return (
    <>
      <div className="flex flex-col gap-5 pb-6 animate-fade-in">

        {/* ── Greeting ────────────────────────────────────────────────── */}
        <div className="pt-1">
          <p className="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-widest">
            {dayName}, {dateStr}
          </p>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
            {greeting} 👋
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {scheduleText}
          </p>
        </div>

        {/* ── Alert banners (due today + overdue) ─────────────────────── */}
        {(dueTodayList.length > 0 || overdueList.length > 0) && (
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-card p-4">
            <AlertBanner
              dueTodayList={dueTodayList}
              overdueList={overdueList}
            />
          </div>
        )}

        {/* ── Stats grid ──────────────────────────────────────────────── */}
        <section aria-label="Statistics">
          <div className="grid grid-cols-2 gap-3">
            <StatsCard
              label={t('totalCustomers')}
              value={stats.total}
              icon={<MdPeople />}
              variant="primary"
              onClick={() => navigate(ROUTES.CUSTOMERS)}
            />
            <StatsCard
              label={t('dueToday')}
              value={stats.maintenanceToday}
              icon={<MdToday />}
              variant="warning"
              sublabel={t('needService')}
              onClick={() => navigate(ROUTES.CUSTOMERS)}
            />
            <StatsCard
              label={t('upcoming7d')}
              value={stats.upcomingIn7Days}
              icon={<MdUpcoming />}
              variant="success"
              sublabel={t('thisWeek')}
              onClick={() => navigate(ROUTES.CUSTOMERS)}
            />
            <StatsCard
              label={t('overdue')}
              value={stats.overdue}
              icon={<MdWarning />}
              variant="danger"
              sublabel={t('needAttention')}
              onClick={() => navigate(ROUTES.CUSTOMERS)}
            />
          </div>
        </section>

        {/* ── Recent customers ────────────────────────────────────────── */}
        <section aria-label={t('recentCustomers')}>
          <RecentCustomers customers={recentCustomers} />
        </section>

      </div>

      {/* ── Floating Action Button ───────────────────────────────────── */}
      <FloatingActionButton />
    </>
  )
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getGreeting(date: Date, t: (key: string) => string): string {
  const hour = date.getHours()
  if (hour < 12) return t('goodMorning')
  if (hour < 17) return t('goodAfternoon')
  return t('goodEvening')
}
