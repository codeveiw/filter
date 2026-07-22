import { useNavigate } from 'react-router'
import { MdOutlineNotifications, MdWarning, MdToday, MdUpcoming } from 'react-icons/md'
import { format } from 'date-fns'
import { ar } from 'date-fns/locale'

import { useNotifications } from '../hooks/useNotifications'
import { useLanguage } from '@/hooks/useLanguage'
import { ROUTES } from '@/routes/routes.constants'
import type { Customer } from '@/types/customer.types'

export default function NotificationsPage() {
  const { dueToday, overdue, upcoming, totalCount } = useNotifications()
  const { t, language } = useLanguage()
  const navigate = useNavigate()
  
  const isAr = language === 'ar'

  const handleCustomerClick = (id: string) => {
    navigate(ROUTES.customerDetail(id))
  }

  if (totalCount === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 animate-fade-in">
        <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
          <MdOutlineNotifications className="text-4xl text-slate-400 dark:text-slate-500" />
        </div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-2">
          {t('notificationsCaughtUp') || "You're all caught up!"}
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {t('noNotifications') || 'No customers need maintenance right now.'}
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 pb-20 animate-fade-in">
      
      {/* Overdue Section */}
      {overdue.length > 0 && (
        <NotificationSection 
          title={t('overdue')} 
          icon={<MdWarning className="text-danger-500" />}
          customers={overdue}
          onClick={handleCustomerClick}
          isAr={isAr}
          colorClass="bg-danger-50 dark:bg-danger-500/10 border-danger-200 dark:border-danger-500/20"
        />
      )}

      {/* Due Today Section */}
      {dueToday.length > 0 && (
        <NotificationSection 
          title={t('dueToday')} 
          icon={<MdToday className="text-warning-500" />}
          customers={dueToday}
          onClick={handleCustomerClick}
          isAr={isAr}
          colorClass="bg-warning-50 dark:bg-warning-500/10 border-warning-200 dark:border-warning-500/20"
        />
      )}

      {/* Upcoming Section */}
      {upcoming.length > 0 && (
        <NotificationSection 
          title={t('upcoming')} 
          icon={<MdUpcoming className="text-success-500" />}
          customers={upcoming}
          onClick={handleCustomerClick}
          isAr={isAr}
          colorClass="bg-success-50 dark:bg-success-500/10 border-success-200 dark:border-success-500/20"
        />
      )}
      
    </div>
  )
}

function NotificationSection({ 
  title, 
  icon, 
  customers, 
  onClick,
  isAr,
  colorClass
}: { 
  title: string, 
  icon: React.ReactNode, 
  customers: Customer[], 
  onClick: (id: string) => void,
  isAr: boolean,
  colorClass: string
}) {
  return (
    <section>
      <div className="flex items-center gap-2 mb-3 px-1">
        <span className="text-xl">{icon}</span>
        <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">
          {title} ({customers.length})
        </h3>
      </div>
      
      <div className="flex flex-col gap-3">
        {customers.map((c) => {
          const dateObj = new Date(c.nextMaintenanceDate)
          const dateStr = format(dateObj, 'MMM d, yyyy', isAr ? { locale: ar } : undefined)
          
          return (
            <button
              key={c.id}
              onClick={() => onClick(c.id)}
              className={`
                flex flex-col p-4 rounded-2xl border text-left
                active:scale-[0.98] transition-all duration-200 shadow-sm
                ${colorClass}
              `}
            >
              <div className="flex justify-between items-start w-full mb-2">
                <span className="font-semibold text-slate-900 dark:text-white text-base truncate pr-2">
                  {c.name}
                </span>
                <span className="text-xs font-medium text-slate-600 dark:text-slate-400 shrink-0 whitespace-nowrap bg-white/50 dark:bg-black/20 px-2 py-1 rounded-lg">
                  {dateStr}
                </span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 w-full truncate" dir="auto">
                {c.phone} • {c.address}
              </p>
            </button>
          )
        })}
      </div>
    </section>
  )
}
