import { useState } from 'react'
import type { MaintenanceRecord } from '@/types/maintenance.types'
import { Card } from '@/components/ui/Card'

import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { formatDisplayDate } from '@/utils/dateUtils'
import { MdDelete, MdExpandMore, MdExpandLess, MdHistory, MdCheck } from 'react-icons/md'
import { useLanguage } from '@/hooks/useLanguage'

interface MaintenanceHistoryProps {
  records: MaintenanceRecord[]
  onDeleteRecord: (id: string) => void
}

/**
 * MaintenanceHistory — Displays a list of historical maintenance logs.
 *
 * Tapping a history log expands it to show the checked items snaphot.
 */
export function MaintenanceHistory({ records, onDeleteRecord }: MaintenanceHistoryProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [recordToDelete, setRecordToDelete] = useState<string | null>(null)
  const { t } = useLanguage()

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id))
  }

  const handleDelete = () => {
    if (recordToDelete) {
      onDeleteRecord(recordToDelete)
      setRecordToDelete(null)
    }
  }


  if (records.length === 0) {
    return (
      <Card padding="md" flat className="text-center py-6">
        <MdHistory className="text-3xl text-slate-300 dark:text-slate-600 mx-auto mb-2" />
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {t('noHistory')}
        </p>
      </Card>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {records.map((record) => {
        const isExpanded = expandedId === record.id
        const checkedCount = record.itemsSnapshot.filter((i) => i.checked).length
        const totalCount = record.itemsSnapshot.length

        return (
          <Card key={record.id} padding="none" flat className="overflow-hidden">
            {/* Summary Row */}
            <button
              onClick={() => toggleExpand(record.id)}
              className="w-full flex items-center justify-between p-4 text-left active:bg-slate-50/50 dark:active:bg-slate-800/30 transition-colors"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-800 dark:text-white">
                  {formatDisplayDate(record.completedAt)}
                </p>
                {totalCount > 0 && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {t('tasksCompleted', { checked: checkedCount, total: totalCount })}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {/* Delete button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setRecordToDelete(record.id)
                  }}
                  className="
                    w-8 h-8 rounded-xl flex items-center justify-center
                    text-danger-500 hover:bg-danger-50 dark:hover:bg-red-900/20
                    transition-all duration-150 active:scale-90
                  "
                  aria-label="Delete history record"
                >
                  <MdDelete className="text-lg" />
                </button>

                {/* Expand indicator */}
                <span className="text-slate-400 dark:text-slate-600 text-xl">
                  {isExpanded ? <MdExpandLess /> : <MdExpandMore />}
                </span>
              </div>
            </button>

            {/* Expandable Details */}
            {isExpanded && (
              <div className="px-4 pb-4 pt-1 border-t border-slate-50 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-900/10">
                {/* Checklist snapshot */}
                {totalCount > 0 ? (
                  <div className="flex flex-col gap-1.5 mt-2">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-1">
                      {t('checklistTasks')}
                    </p>
                    {record.itemsSnapshot.map((item) => (
                      <div key={item.id} className="flex items-center gap-2 text-xs">
                        {item.checked ? (
                          <MdCheck className="text-success-600 dark:text-success-400 text-sm shrink-0" />
                        ) : (
                          <span className="w-3.5 h-3.5 rounded-full border border-slate-300 dark:border-slate-600 shrink-0" />
                        )}
                        <span
                          className={[
                            'font-medium',
                            item.checked
                              ? 'text-slate-700 dark:text-slate-300'
                              : 'text-slate-400 dark:text-slate-500 italic',
                          ].join(' ')}
                        >
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : null}

                {/* Notes */}
                {record.notes && (
                  <div className="mt-3">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-1">
                      {t('serviceNotes')}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed bg-white dark:bg-slate-800 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800/80">
                      {record.notes}
                    </p>
                  </div>
                )}
                
                {/* Share Action */}
                {/* Invoice sharing removed */}
              </div>
            )}
          </Card>
        )
      })}

      <ConfirmDialog
        isOpen={recordToDelete !== null}
        onClose={() => setRecordToDelete(null)}
        onConfirm={handleDelete}
        title={t('deleteRecord')}
        message={t('deleteRecordMsg')}
        confirmLabel={t('delete')}
        variant="danger"
      />
    </div>
  )
}
