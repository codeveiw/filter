import { Outlet, useLocation, useNavigate } from 'react-router'
import { MdOutlineNotifications } from 'react-icons/md'
import { BottomNav } from './BottomNav'
import { TopHeader } from './TopHeader'
import { ROUTES } from '@/routes/routes.constants'
import { useLanguage } from '@/hooks'
import { useNotifications } from '@/features/notifications/hooks/useNotifications'

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * MainLayout — shell for all bottom-tab pages.
 */
export function MainLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const { t } = useLanguage()
  const { totalCount } = useNotifications()

  const getMeta = () => {
    switch (location.pathname) {
      case ROUTES.DASHBOARD:
        return {
          title: t('appName'),
          subtitle: t('appName') === 'FilterPro' ? 'Maintenance Manager' : 'مدير عمليات الصيانة'
        }
      case ROUTES.CUSTOMERS:
        return { title: t('customersTitle') }
      case ROUTES.TEMPLATES:
        return { title: t('templatesTitle') }
      case ROUTES.NOTIFICATIONS:
        return { title: t('notificationsTitle') }
      case ROUTES.SETTINGS:
        return { title: t('settingsTitle') }
      default:
        return { title: t('appName') }
    }
  }

  const meta = getMeta()

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-slate-900">

      {/* Sticky top header — auto-updates title per tab */}
      <TopHeader
        title={meta.title}
        subtitle={meta.subtitle}
        showBack={false}
        rightAction={
          location.pathname !== ROUTES.NOTIFICATIONS && (
            <button
              onClick={() => navigate(ROUTES.NOTIFICATIONS)}
              className="relative p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <MdOutlineNotifications className="text-2xl text-slate-600 dark:text-slate-300" />
              {totalCount > 0 && (
                <span className="absolute top-1 right-1 bg-danger-500 text-white text-[9px] font-bold px-1 min-w-[16px] h-4 flex items-center justify-center rounded-full border border-white dark:border-slate-800">
                  {totalCount > 99 ? '99+' : totalCount}
                </span>
              )}
            </button>
          )
        }
      />

      {/* Scrollable page content */}
      <main
        className="
          overflow-y-auto
          pb-safe
          px-4 pt-4
          min-h-[calc(100vh-3.5rem)]
        "
      >
        <Outlet />
      </main>

      {/* Fixed bottom navigation */}
      <BottomNav />
    </div>
  )
}
