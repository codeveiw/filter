import { useNavigate } from 'react-router'
import { format } from 'date-fns'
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
  const { stats, recentCustomers, dueTodayList, overdueList, isLoading } =
    useDashboardStats()

  if (isLoading) {
    return <LoadingSpinner centered size="lg" label="Loading dashboard…" />
  }

  const today      = new Date()
  const dayName    = format(today, 'EEEE')       // "Friday"
  const dateStr    = format(today, 'MMM d, yyyy') // "Jul 18, 2025"

  return (
    <>
      <div className="flex flex-col gap-5 pb-6 animate-fade-in">

        {/* ── Greeting ────────────────────────────────────────────────── */}
        <div className="pt-1">
          <p className="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-widest">
            {dayName}, {dateStr}
          </p>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
            Good{getGreetingPeriod(today)} 👋
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {stats.total === 0
              ? 'Welcome! Add your first customer to get started.'
              : `You have ${stats.maintenanceToday} maintenance${stats.maintenanceToday !== 1 ? 's' : ''} scheduled today.`}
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
              label="Total Customers"
              value={stats.total}
              icon={<MdPeople />}
              variant="primary"
              onClick={() => navigate(ROUTES.CUSTOMERS)}
            />
            <StatsCard
              label="Due Today"
              value={stats.maintenanceToday}
              icon={<MdToday />}
              variant="warning"
              sublabel="Need service"
              onClick={() => navigate(ROUTES.CUSTOMERS)}
            />
            <StatsCard
              label="Upcoming (7d)"
              value={stats.upcomingIn7Days}
              icon={<MdUpcoming />}
              variant="success"
              sublabel="This week"
              onClick={() => navigate(ROUTES.CUSTOMERS)}
            />
            <StatsCard
              label="Overdue"
              value={stats.overdue}
              icon={<MdWarning />}
              variant="danger"
              sublabel="Need attention"
              onClick={() => navigate(ROUTES.CUSTOMERS)}
            />
          </div>
        </section>

        {/* ── Recent customers ────────────────────────────────────────── */}
        <section aria-label="Recent customers">
          <RecentCustomers customers={recentCustomers} />
        </section>

      </div>

      {/* ── Floating Action Button ───────────────────────────────────── */}
      <FloatingActionButton />
    </>
  )
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getGreetingPeriod(date: Date): string {
  const hour = date.getHours()
  if (hour < 12) return ' morning'
  if (hour < 17) return ' afternoon'
  return ' evening'
}
