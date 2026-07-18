import { MdWarningAmber, MdDeleteForever } from 'react-icons/md'
import { Modal } from './Modal'
import { Button } from './Button'

// ─── Types ────────────────────────────────────────────────────────────────────

type ConfirmVariant = 'danger' | 'warning' | 'primary'

interface ConfirmDialogProps {
  isOpen:         boolean
  onClose:        () => void
  onConfirm:      () => void
  title:          string
  message:        string
  confirmLabel?:  string
  cancelLabel?:   string
  variant?:       ConfirmVariant
  isLoading?:     boolean
}

// ─── Config ───────────────────────────────────────────────────────────────────

const VARIANT_CONFIG: Record<ConfirmVariant, {
  icon:    React.ReactNode
  iconBg:  string
  btnVariant: 'danger' | 'primary'
}> = {
  danger: {
    icon:       <MdDeleteForever className="text-3xl text-danger-600 dark:text-danger-400" />,
    iconBg:     'bg-danger-50 dark:bg-red-900/30',
    btnVariant: 'danger',
  },
  warning: {
    icon:       <MdWarningAmber className="text-3xl text-warning-600 dark:text-warning-400" />,
    iconBg:     'bg-warning-50 dark:bg-orange-900/30',
    btnVariant: 'primary',
  },
  primary: {
    icon:       <MdWarningAmber className="text-3xl text-primary-600 dark:text-primary-400" />,
    iconBg:     'bg-primary-50 dark:bg-blue-900/30',
    btnVariant: 'primary',
  },
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * ConfirmDialog — modal for destructive or important confirmations.
 *
 * Used for:
 *  - Delete customer confirmation
 *  - Delete template confirmation
 *  - Complete maintenance confirmation
 *
 * @example
 * <ConfirmDialog
 *   isOpen={isOpen}
 *   onClose={() => setIsOpen(false)}
 *   onConfirm={handleDelete}
 *   title="Delete Customer"
 *   message="This will permanently delete Ahmed Mohamed and all maintenance history."
 *   confirmLabel="Delete"
 *   variant="danger"
 * />
 */
export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel  = 'Cancel',
  variant      = 'danger',
  isLoading    = false,
}: ConfirmDialogProps) {
  const config = VARIANT_CONFIG[variant]

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      persistent={isLoading}
      footer={
        <div className="flex flex-col gap-2">
          <Button
            variant={config.btnVariant}
            fullWidth
            isLoading={isLoading}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
          <Button
            variant="ghost"
            fullWidth
            onClick={onClose}
            disabled={isLoading}
          >
            {cancelLabel}
          </Button>
        </div>
      }
    >
      <div className="flex flex-col items-center text-center py-2">
        {/* Icon */}
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${config.iconBg}`}>
          {config.icon}
        </div>

        {/* Title */}
        <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
          {title}
        </h3>

        {/* Message */}
        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
          {message}
        </p>
      </div>
    </Modal>
  )
}
