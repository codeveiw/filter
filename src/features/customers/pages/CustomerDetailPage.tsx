import { useState }    from 'react'
import { useParams, useNavigate } from 'react-router'
import {
  MdPhone,
  MdLocationOn,
  MdEdit,
  MdDelete,
  MdBuildCircle,
  MdCalendarToday,
  MdSchedule,
  MdContentCopy,
} from 'react-icons/md'

import { useCustomers }         from '../hooks/useCustomers'
import { useMaintenance }       from '@/features/maintenance/hooks/useMaintenance'
import { MaintenanceHistory }   from '@/features/maintenance/components/MaintenanceHistory'
import { TopHeader }            from '@/layouts/TopHeader'
import { Avatar }               from '@/components/ui/Avatar'
import { Badge }                from '@/components/ui/Badge'
import { StatusBadge }          from '@/components/ui/StatusBadge'
import { Card }                 from '@/components/ui/Card'
import { Button }               from '@/components/ui/Button'
import { ConfirmDialog }        from '@/components/ui/ConfirmDialog'
import { ErrorState }           from '@/components/ui/ErrorState'
import { ROUTES }               from '@/routes/routes.constants'
import { formatDisplayDate, daysFromToday }    from '@/utils/dateUtils'
import { formatPhone, formatServiceCategory } from '@/utils/formatUtils'
import { useLanguage }          from '@/hooks/useLanguage'

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * CustomerDetailPage — full customer profile view.
 *
 * Sections:
 *  1. Header card: avatar, name, status, category
 *  2. Contact & location info
 *  3. Service dates (installed / next maintenance)
 *  4. Maintenance items checklist (read-only preview)
 *  5. Notes
 *  6. Action buttons: Mark Complete / Edit / Delete
 *
 * "Mark as Complete" updates the next maintenance date
 * and will record history in Step 9.
 */
export default function CustomerDetailPage() {
  const { id }   = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { t }    = useLanguage()
  const { customers, deleteCustomer } = useCustomers()
  const { records, deleteRecord } = useMaintenance(id)

  const [isDeleteOpen,   setIsDeleteOpen]   = useState(false)
  const [isDeleting,     setIsDeleting]     = useState(false)

  const customer = customers.find((c) => c.id === id)

  if (!customer) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        <TopHeader title={t('detailTitle')} showBack />
        <ErrorState
          title={t('customerNotFound')}
          message={t('customerNotFoundMsg')}
          onRetry={() => navigate(ROUTES.CUSTOMERS, { replace: true })}
          retryLabel={t('backToCustomers')}
        />
      </div>
    )
  }

  // ── Handlers ──────────────────────────────────────────────────────────

  const handleDelete = () => {
    setIsDeleting(true)
    deleteCustomer(customer.id)
    setIsDeleting(false)
    navigate(ROUTES.CUSTOMERS, { replace: true })
  }

  // ── Render ────────────────────────────────────────────────────────────
  const isUrgent = customer.status === 'overdue' || customer.status === 'due_today'

  return (
    <>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        <TopHeader
          title={t('detailTitle')}
          showBack
          rightAction={
            <button
              onClick={() => navigate(ROUTES.customerEdit(customer.id))}
              aria-label={t('edit')}
              className="
                flex items-center justify-center w-9 h-9 rounded-xl
                text-primary-600 dark:text-primary-400
                hover:bg-primary-50 dark:hover:bg-slate-700
                active:scale-90 transition-all duration-150
              "
            >
              <MdEdit className="text-2xl" />
            </button>
          }
        />

        <div className="px-4 py-5 flex flex-col gap-4 animate-fade-in">

          {/* ── Hero Card ────────────────────────────────────────── */}
          <Card padding="md">
            <div className="flex items-center gap-4">
              <Avatar name={customer.name} size="xl" />
              <div className="flex-1 min-w-0">
                <h1 className="text-xl font-bold text-slate-900 dark:text-white leading-tight truncate">
                  {customer.name}
                </h1>
                <div className="flex flex-wrap items-center gap-2 mt-1.5">
                  <StatusBadge status={customer.status} />
                  <Badge variant="default" size="sm">
                    {formatServiceCategory(customer.serviceCategory, customer.customCategory)}
                  </Badge>
                </div>
              </div>
            </div>
          </Card>

          {/* ── Contact Info ─────────────────────────────────────── */}
          <Card padding="md">
            <SectionLabel>{t('contactLocation')}</SectionLabel>
            <div className="flex flex-col gap-3 mt-3">
              <DetailRow
                icon={<MdPhone className="text-primary-500" />}
                label={t('phone')}
                value={formatPhone(customer.phone)}
                onCopy={() => copyToClipboard(customer.phone)}
              />
              <DetailRow
                icon={<MdLocationOn className="text-success-600" />}
                label={t('address')}
                value={customer.address}
              />
            </div>
          </Card>

          {/* ── Service Dates ────────────────────────────────────── */}
          <Card padding="md">
            <SectionLabel>{t('serviceSchedule')}</SectionLabel>
            <div className="flex flex-col gap-3 mt-3">
              <DetailRow
                icon={<MdBuildCircle className="text-slate-400" />}
                label={t('installationDate')}
                value={formatDisplayDate(customer.installationDate)}
              />
              <DetailRow
                icon={<MdSchedule className="text-slate-400" />}
                label={t('maintenanceEvery')}
                value={`${customer.maintenanceInterval} ${t('months')}`}
              />
              <DetailRow
                icon={
                  <MdCalendarToday
                    className={isUrgent ? 'text-danger-500' : 'text-slate-400'}
                  />
                }
                label={t('nextMaintenance')}
                value={formatDisplayDate(customer.nextMaintenanceDate)}
                accent={isUrgent}
              />
            </div>
          </Card>

          {customer.templateName && (
            <Card padding="md">
              <SectionLabel>{t('linkedTemplate')}</SectionLabel>
              <div className="flex flex-col gap-3 mt-3">
                <DetailRow
                  icon={<MdBuildCircle className="text-slate-400" />}
                  label={t('templateName')}
                  value={customer.templateName}
                />
                {customer.templateCategory && (
                  <DetailRow
                    icon={<MdBuildCircle className="text-slate-400" />}
                    label={t('templateCategory')}
                    value={t(customer.templateCategory === 'water_filter' ? 'waterFilter' : customer.templateCategory === 'air_conditioner' ? 'ac' : 'custom')}
                  />
                )}
                {customer.templateSnapshot?.items.length ? (
                  <div className="space-y-3 mt-4">
                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                      {t('checklistItems')} ({customer.templateSnapshot.items.length})
                    </p>
                    <div className="flex flex-col gap-2.5">
                      {customer.templateSnapshot.items.map((item) => {
                        const daysLeft = item.nextReplacementDate ? daysFromToday(item.nextReplacementDate) : null
                        let statusText = ''
                        let statusColor = 'bg-slate-100 text-slate-600 dark:bg-slate-850 dark:text-slate-300'
                        
                        if (daysLeft !== null) {
                          if (daysLeft < 0) {
                            statusText = t('daysOverdue', { count: Math.abs(daysLeft) })
                            statusColor = 'bg-danger-50 text-danger-700 dark:bg-danger-900/20 dark:text-danger-400'
                          } else if (daysLeft === 0) {
                            statusText = t('dueTodayLabel')
                            statusColor = 'bg-danger-50 text-danger-700 dark:bg-danger-900/20 dark:text-danger-400'
                          } else if (daysLeft <= 7) {
                            statusText = t('inDays', { count: daysLeft })
                            statusColor = 'bg-warning-50 text-warning-700 dark:bg-warning-900/20 dark:text-warning-400'
                          } else {
                            statusText = formatDisplayDate(item.nextReplacementDate!)
                            statusColor = 'bg-success-50 text-success-700 dark:bg-success-900/20 dark:text-success-400'
                          }
                        }

                        return (
                          <div
                            key={item.id}
                            className="flex items-center justify-between p-3 rounded-2xl bg-slate-50/50 dark:bg-slate-850/50 border border-slate-100 dark:border-slate-800"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span className="text-xl text-primary-500 shrink-0">
                                <MdBuildCircle />
                              </span>
                              <div className="min-w-0">
                                <p className="text-sm font-semibold text-slate-800 dark:text-white truncate">
                                  {item.label}
                                </p>
                                {item.replacementIntervalMonths && (
                                  <p className="text-xs text-slate-400 dark:text-slate-500">
                                    {t('every')} {item.replacementIntervalMonths} {t('months')}
                                  </p>
                                )}
                              </div>
                            </div>
                            {statusText && (
                              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full shrink-0 ${statusColor}`}>
                                {statusText}
                              </span>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ) : null}
              </div>
            </Card>
          )}

          {/* ── Notes ───────────────────────────────────────────── */}
          {customer.notes && (
            <Card padding="md">
              <SectionLabel>{t('notes')}</SectionLabel>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {customer.notes}
              </p>
            </Card>
          )}

          {/* ── Maintenance history placeholder ──────────────────── */}
          <Card padding="md" flat>
            <SectionLabel>{t('historyTitle')}</SectionLabel>
            <div className="mt-2.5">
              <MaintenanceHistory records={records} onDeleteRecord={deleteRecord} />
            </div>
          </Card>

          {/* ── Action Buttons ───────────────────────────────────── */}
          <div className="flex flex-col gap-3 pt-2 pb-4">
            {/* Back */}
            <Button
              variant="primary"
              fullWidth
              size="lg"
              onClick={() => navigate(ROUTES.CUSTOMERS)}
            >
              {t('back')}
            </Button>

            {/* Edit */}
            <Button
              variant="secondary"
              fullWidth
              leftIcon={<MdEdit className="text-lg" />}
              onClick={() => navigate(ROUTES.customerEdit(customer.id))}
            >
              {t('editCustomerBtn')}
            </Button>

            {/* Delete */}
            <Button
              variant="ghost"
              fullWidth
              leftIcon={<MdDelete className="text-lg" />}
              onClick={() => setIsDeleteOpen(true)}
              className="text-danger-600 dark:text-danger-400 hover:bg-danger-50 dark:hover:bg-red-900/20"
            >
              {t('deleteCustomerBtn')}
            </Button>
          </div>

        </div>
      </div>

      {/* ── Delete Confirmation ───────────────────────────────────── */}
      <ConfirmDialog
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDelete}
        isLoading={isDeleting}
        title={t('deleteCustomerConfirmTitle')}
        message={t('deleteCustomerConfirmMsg', { name: customer.name })}
        confirmLabel={t('deleteCustomerBtn')}
        variant="danger"
      />
    </>
  )
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
      {children}
    </p>
  )
}

function DetailRow({
  icon,
  label,
  value,
  accent = false,
  onCopy,
}: {
  icon:    React.ReactNode
  label:   string
  value:   string
  accent?: boolean
  onCopy?: () => void
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="text-xl mt-0.5 shrink-0">{icon}</span>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-slate-400 dark:text-slate-500">{label}</p>
        <p className={[
          'text-sm font-medium mt-0.5',
          accent
            ? 'text-danger-600 dark:text-danger-400'
            : 'text-slate-800 dark:text-white',
        ].join(' ')}>
          {value}
        </p>
      </div>
      {onCopy && (
        <button
          onClick={onCopy}
          aria-label={`Copy ${label}`}
          className="text-slate-300 dark:text-slate-600 hover:text-slate-500 transition-colors"
        >
          <MdContentCopy className="text-base" />
        </button>
      )}
    </div>
  )
}

function copyToClipboard(text: string) {
  navigator.clipboard.writeText(text).catch(() => {
    // Clipboard API not available in some WebViews — silent fail
  })
}
