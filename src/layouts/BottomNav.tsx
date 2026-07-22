import { NavLink } from 'react-router'
import {
  MdDashboard,
  MdPeople,
  MdSettings,
  MdOutlineNotifications,
} from 'react-icons/md'
import { ROUTES } from '@/routes/routes.constants'
import { useLanguage } from '@/hooks'
import { useNotifications } from '@/features/notifications/hooks/useNotifications'

// ─── Nav item definition ──────────────────────────────────────────────────────

interface NavItem {
  to: string
  translationKey: string
  Icon: React.ComponentType<{ className?: string }>
}

const NAV_ITEMS: NavItem[] = [
  { to: ROUTES.DASHBOARD,  translationKey: 'dashboard',  Icon: MdDashboard },
  { to: ROUTES.CUSTOMERS,  translationKey: 'customers',  Icon: MdPeople },
  { to: ROUTES.NOTIFICATIONS, translationKey: 'notificationsTitle', Icon: MdOutlineNotifications },
  { to: ROUTES.SETTINGS,   translationKey: 'settings',   Icon: MdSettings },
]

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * BottomNav — fixed bottom navigation bar.
 */
export function BottomNav() {
  const { t } = useLanguage()
  const { totalCount } = useNotifications()

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 
                 bg-white dark:bg-slate-800 
                 shadow-nav border-t border-slate-100 dark:border-slate-700
                 flex items-center justify-around
                 h-nav"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      {NAV_ITEMS.map(({ to, translationKey, Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === ROUTES.DASHBOARD}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-1 
             flex-1 h-full pressable
             transition-colors duration-200
             ${isActive
               ? 'text-primary-600 dark:text-primary-400'
               : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
             }`
          }
        >
          {({ isActive }) => (
            <>
              <div className="relative">
                <Icon className={`text-2xl transition-transform duration-200 ${isActive ? 'scale-110' : ''}`} />
                {to === ROUTES.NOTIFICATIONS && totalCount > 0 && (
                  <span className="absolute -top-1 -right-2 bg-danger-500 text-white text-[9px] font-bold px-1 min-w-[16px] h-4 flex items-center justify-center rounded-full border border-white dark:border-slate-800">
                    {totalCount > 99 ? '99+' : totalCount}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-medium leading-none">
                {t(translationKey)}
              </span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}
