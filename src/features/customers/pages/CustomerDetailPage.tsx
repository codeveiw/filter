import { useState }    from 'react'
import { useParams, useNavigate } from 'react-router'
import {
  MdPhone,
  MdLocationOn,
  MdEdit,
  MdDelete,
  MdCheckCircle,
  MdBuildCircle,
  MdCalendarToday,
  MdSchedule,
  MdContentCopy,
} from 'react-icons/md'

import { useCustomers }         from '../hooks/useCustomers'
import { useMaintenance }       from '@/features/maintenance/hooks/useMaintenance'
import { CompleteMaintenanceModal } from '@/features/maintenance/components/CompleteMaintenanceModal'
import { MaintenanceHistory }   from '@/features/maintenance/components/MaintenanceHistory'
import { TopHeader }            from '@/layouts/TopHeader'
import { Avatar }               from '@/components/ui/Avatar'
import { Badge }                from '@/components/ui/Badge'
import { StatusBadge }          from '@/components/ui/StatusBadge'
import { Card }                 from '@/components/ui/Card'
import { Button }               from '@/components/ui/Button'
import { ConfirmDialog }        from '@/components/ui/ConfirmDialog'
import { ErrorState }           from '@/components/ui/ErrorState'
import { Modal }                from '@/components/ui/Modal'
import { ROUTES }               from '@/routes/routes.constants'
import { formatDisplayDate }    from '@/utils/dateUtils'
import { formatPhone, formatServiceCategory } from '@/utils/formatUtils'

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
  const { customers, deleteCustomer } = useCustomers()
  const { records, completeMaintenance, deleteRecord } = useMaintenance(id)

  const [isDeleteOpen,   setIsDeleteOpen]   = useState(false)
  const [isCompleteOpen, setIsCompleteOpen] = useState(false)
  const [isDeleting,     setIsDeleting]     = useState(false)

  const customer = customers.find((c) => c.id === id)

  if (!customer) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        <TopHeader title="Customer Details" showBack />
        <ErrorState
          title="Customer Not Found"
          message="This customer may have been deleted."
          onRetry={() => navigate(ROUTES.CUSTOMERS, { replace: true })}
          retryLabel="Back to Customers"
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

  const handleMaintenanceComplete = (values: Parameters<typeof completeMaintenance>[1]) => {
    completeMaintenance(customer.id, values)
    setIsCompleteOpen(false)
  }

  // ── Render ────────────────────────────────────────────────────────────
  const isUrgent = customer.status === 'overdue' || customer.status === 'due_today'

  return (
    <>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        <TopHeader
          title="Customer Details"
          showBack
          rightAction={
            <button
              onClick={() => navigate(ROUTES.customerEdit(customer.id))}
              aria-label="Edit customer"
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
            <SectionLabel>Contact & Location</SectionLabel>
            <div className="flex flex-col gap-3 mt-3">
              <DetailRow
                icon={<MdPhone className="text-primary-500" />}
                label="Phone"
                value={formatPhone(customer.phone)}
                onCopy={() => copyToClipboard(customer.phone)}
              />
              <DetailRow
                icon={<MdLocationOn className="text-success-600" />}
                label="Address"
                value={customer.address}
              />
            </div>
          </Card>

          {/* ── Service Dates ────────────────────────────────────── */}
          <Card padding="md">
            <SectionLabel>Service Schedule</SectionLabel>
            <div className="flex flex-col gap-3 mt-3">
              <DetailRow
                icon={<MdBuildCircle className="text-slate-400" />}
                label="Installation Date"
                value={formatDisplayDate(customer.installationDate)}
              />
              <DetailRow
                icon={<MdSchedule className="text-slate-400" />}
                label="Maintenance Every"
                value={`${customer.maintenanceInterval} Month${customer.maintenanceInterval !== 1 ? 's' : ''}`}
              />
              <DetailRow
                icon={
                  <MdCalendarToday
                    className={isUrgent ? 'text-danger-500' : 'text-slate-400'}
                  />
                }
                label="Next Maintenance"
                value={formatDisplayDate(customer.nextMaintenanceDate)}
                accent={isUrgent}
              />
            </div>
          </Card>

          {/* ── Notes ───────────────────────────────────────────── */}
          {customer.notes && (
            <Card padding="md">
              <SectionLabel>Notes</SectionLabel>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {customer.notes}
              </p>
            </Card>
          )}

          {/* ── Maintenance history placeholder ──────────────────── */}
          <Card padding="md" flat>
            <SectionLabel>Maintenance History</SectionLabel>
            <div className="mt-2.5">
              <MaintenanceHistory records={records} onDeleteRecord={deleteRecord} />
            </div>
          </Card>

          {/* ── Action Buttons ───────────────────────────────────── */}
          <div className="flex flex-col gap-3 pt-2 pb-4">
            {/* Mark Complete */}
            <Button
              variant="primary"
              fullWidth
              size="lg"
              leftIcon={<MdCheckCircle className="text-xl" />}
              onClick={() => setIsCompleteOpen(true)}
            >
              Mark Maintenance Complete
            </Button>

            {/* Edit */}
            <Button
              variant="secondary"
              fullWidth
              leftIcon={<MdEdit className="text-lg" />}
              onClick={() => navigate(ROUTES.customerEdit(customer.id))}
            >
              Edit Customer
            </Button>

            {/* Delete */}
            <Button
              variant="ghost"
              fullWidth
              leftIcon={<MdDelete className="text-lg" />}
              onClick={() => setIsDeleteOpen(true)}
              className="text-danger-600 dark:text-danger-400 hover:bg-danger-50 dark:hover:bg-red-900/20"
            >
              Delete Customer
            </Button>
          </div>

        </div>
      </div>

      {/* ── Complete Maintenance Modal ────────────────────────────── */}
      <CompleteMaintenanceModal
        isOpen={isCompleteOpen}
        onClose={() => setIsCompleteOpen(false)}
        customer={customer}
        onSave={handleMaintenanceComplete}
      />

      {/* ── Delete Confirmation ───────────────────────────────────── */}
      <ConfirmDialog
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDelete}
        isLoading={isDeleting}
        title="Delete Customer"
        message={`This will permanently delete ${customer.name} and all their maintenance records. This cannot be undone.`}
        confirmLabel="Delete Customer"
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
