import { useNavigate } from 'react-router'
import { MdEdit, MdDelete, MdContentCopy, MdPlaylistAddCheck } from 'react-icons/md'
import type { MaintenanceTemplate } from '@/types/template.types'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { ROUTES } from '@/routes/routes.constants'
import { useLanguage } from '@/hooks/useLanguage'

interface TemplateCardProps {
  template: MaintenanceTemplate
  onDelete: (template: MaintenanceTemplate) => void
  onDuplicate: (templateId: string) => void
}

/**
 * TemplateCard — Represents a single maintenance checklist template.
 */
export function TemplateCard({ template, onDelete, onDuplicate }: TemplateCardProps) {
  const navigate = useNavigate()
  const { t } = useLanguage()

  return (
    <Card padding="md" className="flex flex-col gap-3">
      {/* Title + Badge */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-base font-semibold text-slate-900 dark:text-white truncate">
          {template.name}
        </h3>
        <Badge variant="purple" size="sm" className="shrink-0">
          <MdPlaylistAddCheck className="text-sm mr-1 inline-block" />
          {template.items.length === 1
            ? t('itemsCountSingle')
            : t('itemsCountPlural', { count: template.items.length })}
        </Badge>
      </div>

      {/* Description */}
      {template.description ? (
        <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
          {template.description}
        </p>
      ) : (
        <p className="text-sm text-slate-400 dark:text-slate-600 italic">
          {t('noDescription')}
        </p>
      )}

      {/* Action buttons footer */}
      <div className="flex items-center gap-1.5 pt-2 border-t border-slate-50 dark:border-slate-700/50 mt-1">
        {/* Edit */}
        <button
          onClick={() => navigate(ROUTES.templateEdit(template.id))}
          aria-label={`Edit ${template.name}`}
          className="
            flex items-center gap-1.5 px-3 py-1.5
            text-xs font-medium
            text-primary-600 dark:text-primary-400
            bg-primary-50 dark:bg-primary-900/20
            rounded-xl
            hover:bg-primary-100 dark:hover:bg-primary-900/40
            active:scale-95 transition-all duration-150
          "
        >
          <MdEdit className="text-sm" />
          {t('edit')}
        </button>

        {/* Duplicate */}
        <button
          onClick={() => onDuplicate(template.id)}
          aria-label={`Duplicate ${template.name}`}
          className="
            flex items-center gap-1.5 px-3 py-1.5
            text-xs font-medium
            text-purple-600 dark:text-purple-400
            bg-purple-50 dark:bg-purple-900/20
            rounded-xl
            hover:bg-purple-100 dark:hover:bg-purple-900/40
            active:scale-95 transition-all duration-150
          "
        >
          <MdContentCopy className="text-xs" />
          {t('duplicate')}
        </button>

        {/* Delete */}
        <button
          onClick={() => onDelete(template)}
          aria-label={`Delete ${template.name}`}
          className="
            flex items-center gap-1.5 px-3 py-1.5
            text-xs font-medium
            text-danger-600 dark:text-danger-400
            bg-danger-50 dark:bg-red-900/20
            rounded-xl
            hover:bg-danger-100 dark:hover:bg-red-900/40
            active:scale-95 transition-all duration-150
            ml-auto
          "
        >
          <MdDelete className="text-sm" />
          {t('delete')}
        </button>
      </div>
    </Card>
  )
}
