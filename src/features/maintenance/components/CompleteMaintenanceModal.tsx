import { useState, useEffect } from 'react'
import type { Customer } from '@/types/customer.types'
import type { MaintenanceItem } from '@/types/template.types'
import { Modal, DatePicker, Textarea, Button } from '@/components/ui'
import { useTemplates } from '@/features/templates/hooks/useTemplates'
import { todayISO } from '@/utils/dateUtils'
import { MdCheckBoxOutlineBlank, MdCheckCircle } from 'react-icons/md'

interface CompleteMaintenanceModalProps {
  isOpen: boolean
  onClose: () => void
  customer: Customer
  onSave: (values: { completedAt: string; notes?: string; itemsSnapshot: MaintenanceItem[] }) => void
}

/**
 * CompleteMaintenanceModal — Screen/Dialog overlay to complete maintenance.
 *
 * Allows checking off items from the template linked to the customer,
 * changing the completion date, and adding optional notes.
 */
export function CompleteMaintenanceModal({
  isOpen,
  onClose,
  customer,
  onSave,
}: CompleteMaintenanceModalProps) {
  const { getTemplateById } = useTemplates()
  const [completedAt, setCompletedAt] = useState(todayISO())
  const [notes, setNotes] = useState('')
  const [items, setItems] = useState<MaintenanceItem[]>([])

  // Load template items when modal opens
  useEffect(() => {
    if (isOpen) {
      setCompletedAt(todayISO())
      setNotes('')

      if (customer.templateId) {
        const template = getTemplateById(customer.templateId)
        if (template) {
          setItems(
            template.items.map((item) => ({
              ...item,
              checked: false, // Start unchecked so the technician checks them off
            }))
          )
        } else {
          setItems([])
        }
      } else {
        setItems([])
      }
    }
  }, [isOpen, customer, getTemplateById])

  const toggleItem = (itemId: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, checked: !item.checked } : item
      )
    )
  }

  const handleSave = () => {
    onSave({
      completedAt,
      notes: notes.trim() || undefined,
      itemsSnapshot: items,
    })
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Complete Maintenance"
      maxWidth="max-w-md"
      footer={
        <div className="flex flex-col gap-2">
          <Button
            variant="primary"
            fullWidth
            onClick={handleSave}
            leftIcon={<MdCheckCircle className="text-xl" />}
          >
            Save Record
          </Button>
          <Button variant="ghost" fullWidth onClick={onClose}>
            Cancel
          </Button>
        </div>
      }
    >
      <div className="flex flex-col gap-4 py-2">
        {/* Date picker */}
        <DatePicker
          label="Completion Date"
          value={completedAt}
          onChange={(e) => setCompletedAt(e.target.value)}
        />

        {/* Checklist */}
        {items.length > 0 ? (
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Checklist Items
            </label>
            <div className="max-h-60 overflow-y-auto flex flex-col gap-2 pr-1 border border-slate-100 dark:border-slate-800 rounded-2xl p-2 bg-slate-50/50 dark:bg-slate-900/30">
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className="
                    flex items-center gap-3 p-2.5 rounded-xl text-left
                    hover:bg-white dark:hover:bg-slate-800
                    transition-all duration-150 active:scale-[0.98]
                  "
                >
                  <span className="text-xl shrink-0">
                    {item.checked ? (
                      <MdCheckCircle className="text-primary-600 dark:text-primary-400" />
                    ) : (
                      <MdCheckBoxOutlineBlank className="text-slate-300 dark:text-slate-600" />
                    )}
                  </span>
                  <span
                    className={[
                      'text-sm font-medium transition-colors',
                      item.checked
                        ? 'text-slate-800 dark:text-white line-through opacity-60'
                        : 'text-slate-700 dark:text-slate-300',
                    ].join(' ')}
                  >
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="rounded-2xl p-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800/60 text-center">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No checklist template is linked to this customer.
            </p>
          </div>
        )}

        {/* Notes */}
        <Textarea
          label="Service Notes (Optional)"
          placeholder="e.g. Cleaned filters, replaced Stage 1 cartridge, pressure is normal…"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
        />
      </div>
    </Modal>
  )
}
