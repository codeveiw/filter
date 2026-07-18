import { Outlet, useLocation } from 'react-router'
import { BottomNav } from './BottomNav'
import { TopHeader } from './TopHeader'
import { ROUTES } from '@/routes/routes.constants'
import { useLanguage } from '@/hooks'

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * MainLayout — shell for all bottom-tab pages.
 */
export function MainLayout() {
  const location = useLocation()
  const { t } = useLanguage()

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
