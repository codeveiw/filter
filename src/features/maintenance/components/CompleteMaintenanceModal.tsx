import { useState, useEffect } from 'react'
import type { Customer } from '@/types/customer.types'
import type { MaintenanceItem } from '@/types/maintenance.types'
import { Modal, DatePicker, Textarea, Button } from '@/components/ui'
import { todayISO, daysFromToday, formatDisplayDate } from '@/utils/dateUtils'
import {
  MdCheckCircle,
  MdCheckBoxOutlineBlank,
  MdAdd,
  MdClose,
} from 'react-icons/md'
import { useLanguage } from '@/hooks/useLanguage'

interface CompleteMaintenanceModalProps {
  isOpen: boolean
  onClose: () => void
  customer: Customer
  onSave: (values: { completedAt: string; notes?: string; itemsSnapshot: MaintenanceItem[]; amount?: number }) => void
}

/**
 * CompleteMaintenanceModal — Screen/Dialog overlay to complete maintenance.
 *
 * Lets the technician:
 * - Set the completion date
 * - Add checklist items manually and tick them off
 * - Write optional service notes
 */
export function CompleteMaintenanceModal({
  isOpen,
  onClose,
  customer,
  onSave,
}: CompleteMaintenanceModalProps) {
  const { t } = useLanguage()

  const [completedAt, setCompletedAt] = useState(todayISO())
  const [notes, setNotes] = useState('')
  const [items, setItems] = useState<MaintenanceItem[]>([])
  const [newItemText, setNewItemText] = useState('')
  const [amount, setAmount] = useState<string>('')

  // Pre-populate items with the customer's template snapshot if available
  useEffect(() => {
    if (isOpen) {
      if (customer.templateSnapshot?.items) {
        setItems(
          customer.templateSnapshot.items.map((item) => ({
            id: item.id,
            label: item.label,
            checked: false, // Tech checks what they actually replaced
          }))
        )
      } else {
        setItems([])
      }
    }
  }, [isOpen, customer])

  const reset = () => {
    setCompletedAt(todayISO())
    setNotes('')
    setItems([])
    setNewItemText('')
    setAmount('')
  }

  const handleClose = () => {
    reset()
    onClose()
  }

  const handleSave = () => {
    const parsedAmount = amount ? parseFloat(amount) : undefined
    onSave({
      completedAt,
      notes: notes.trim() || undefined,
      itemsSnapshot: items,
      amount: parsedAmount && !isNaN(parsedAmount) ? parsedAmount : undefined,
    })
    reset()
  }

  const addItem = () => {
    const label = newItemText.trim()
    if (!label) return
    setItems((prev) => [
      ...prev,
      { id: crypto.randomUUID(), label, checked: false },
    ])
    setNewItemText('')
  }

  const toggleItem = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    )
  }

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addItem()
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={t('completeMaintenanceTitle')}
      maxWidth="max-w-md"
      footer={
        <div className="flex flex-col gap-2">
          <Button
            variant="primary"
            fullWidth
            onClick={handleSave}
            leftIcon={<MdCheckCircle className="text-xl" />}
          >
            {t('saveRecord')}
          </Button>
          <Button variant="ghost" fullWidth onClick={handleClose}>
            {t('cancel')}
          </Button>
        </div>
      }
    >
      <div className="flex flex-col gap-4 py-2">

        {/* ── Date picker ───────────────────────────────────────────── */}
        <DatePicker
          label={t('completionDate')}
          value={completedAt}
          onChange={(e) => setCompletedAt(e.target.value)}
        />

        {/* ── Checklist ─────────────────────────────────────────────── */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            {t('checklistItems')}
          </label>

          {/* Add item row */}
          <div className="flex gap-2">
            <input
              type="text"
              value={newItemText}
              onChange={(e) => setNewItemText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t('addChecklistItem')}
              className="
                flex-1 h-10 px-3 rounded-2xl text-sm font-medium
                bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800
                text-slate-800 dark:text-white
                placeholder-slate-400 dark:placeholder-slate-600
                focus:outline-none focus:border-primary-500
                transition-colors duration-150
              "
            />
            <button
              type="button"
              onClick={addItem}
              disabled={!newItemText.trim()}
              className="
                w-10 h-10 rounded-2xl flex items-center justify-center shrink-0
                bg-primary-600 text-white
                hover:bg-primary-700 active:scale-95
                transition-all duration-150
                disabled:opacity-40 disabled:cursor-not-allowed
              "
              aria-label={t('addChecklistItem')}
            >
              <MdAdd className="text-xl" />
            </button>
          </div>

          {/* Item list */}
          {items.length > 0 && (
            <div className="flex flex-col gap-1.5 max-h-52 overflow-y-auto pr-1">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 group"
                >
                  {/* Toggle check */}
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    className="shrink-0 text-xl transition-all duration-150 active:scale-90"
                    aria-label={item.checked ? t('uncheckItem') : t('checkItem')}
                  >
                    {item.checked ? (
                      <MdCheckCircle className="text-primary-600 dark:text-primary-400" />
                    ) : (
                      <MdCheckBoxOutlineBlank className="text-slate-300 dark:text-slate-600" />
                    )}
                  </button>

                  {/* Label */}
                  <div className="flex-1 flex flex-col min-w-0">
                    <span
                      className={[
                        'text-sm font-medium transition-all duration-200',
                        item.checked
                          ? 'line-through opacity-50 text-slate-600 dark:text-slate-400'
                          : 'text-slate-800 dark:text-white',
                      ].join(' ')}
                    >
                      {item.label}
                    </span>
                    {(() => {
                      const templateItem = customer.templateSnapshot?.items.find((t) => t.id === item.id)
                      if (!templateItem?.nextReplacementDate) return null
                      const daysLeft = daysFromToday(templateItem.nextReplacementDate)
                      let text = ''
                      let colorClass = 'text-slate-400 dark:text-slate-500'
                      
                      if (daysLeft < 0) {
                        text = t('daysOverdue', { count: Math.abs(daysLeft) })
                        colorClass = 'text-danger-600 dark:text-danger-400 font-semibold'
                      } else if (daysLeft === 0) {
                        text = t('dueTodayLabel')
                        colorClass = 'text-danger-600 dark:text-danger-400 font-semibold'
                      } else {
                        text = `${t('nextService')}: ${formatDisplayDate(templateItem.nextReplacementDate)}`
                      }
                      
                      return (
                        <span className={`text-[11px] mt-0.5 ${colorClass}`}>
                          {text}
                        </span>
                      )
                    })()}
                  </div>

                  {/* Remove */}
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="
                      shrink-0 w-6 h-6 rounded-lg flex items-center justify-center
                      text-slate-300 dark:text-slate-600
                      hover:text-danger-500 dark:hover:text-danger-400
                      hover:bg-danger-50 dark:hover:bg-red-900/20
                      transition-all duration-150 active:scale-90
                      opacity-0 group-hover:opacity-100
                    "
                    aria-label="Remove item"
                  >
                    <MdClose className="text-sm" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {items.length === 0 && (
            <p className="text-xs text-slate-400 dark:text-slate-600 text-center py-2 italic">
              {t('noChecklistItems')}
            </p>
          )}
        </div>

        {/* ── Notes ─────────────────────────────────────────────────── */}
        <Textarea
          label={t('serviceNotesOptional')}
          placeholder={t('notesPlaceholder')}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
        />

        {/* ── Amount / Cost (Optional) ─────────────────────────────── */}
        <div className="flex flex-col gap-1.5 mt-2">
          <label className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            {t('maintenanceAmount')}
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            placeholder={t('amountPlaceholder')}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="
              w-full h-10 px-3 rounded-2xl text-sm font-medium
              bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800
              text-slate-800 dark:text-white
              placeholder-slate-400 dark:placeholder-slate-600
              focus:outline-none focus:border-primary-500
              transition-colors duration-150
            "
          />
        </div>
      </div>
    </Modal>
  )
}
