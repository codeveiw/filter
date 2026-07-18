import { useState } from 'react'
import { useNavigate } from 'react-router'
import { MdAdd, MdPlaylistAddCheck } from 'react-icons/md'

import { useTemplates } from '../hooks/useTemplates'
import { TemplateCard } from '../components/TemplateCard'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { EmptyState } from '@/components/ui/EmptyState'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { ROUTES } from '@/routes/routes.constants'
import type { MaintenanceTemplate } from '@/types/template.types'

/**
 * TemplatesPage — Lists all templates.
 */
export default function TemplatesPage() {
  const navigate = useNavigate()
  const { templates, isLoading, deleteTemplate, duplicateTemplate } = useTemplates()

  const [templateToDelete, setTemplateToDelete] = useState<MaintenanceTemplate | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDeleteConfirm = () => {
    if (!templateToDelete) return
    setIsDeleting(true)
    deleteTemplate(templateToDelete.id)
    setIsDeleting(false)
    setTemplateToDelete(null)
  }

  const handleDuplicate = (id: string) => {
    duplicateTemplate(id)
  }

  if (isLoading) {
    return <LoadingSpinner centered size="lg" label="Loading templates…" />
  }

  return (
    <>
      <div className="flex flex-col gap-4 pb-20 animate-fade-in">
        {/* Header summary */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {templates.length === 0
              ? 'No templates created yet'
              : `${templates.length} maintenance template${templates.length !== 1 ? 's' : ''}`}
          </p>
        </div>

        {/* Templates List */}
        {templates.length === 0 ? (
          <EmptyState
            icon={<MdPlaylistAddCheck className="text-5xl text-slate-300 dark:text-slate-600" />}
            title="No Templates"
            description="Create checklist templates to reuse for customer maintenance visits."
            actionLabel="Create Template"
            onAction={() => navigate(ROUTES.TEMPLATE_ADD)}
          />
        ) : (
          <div className="grid grid-cols-1 gap-3.5">
            {templates.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                onDelete={setTemplateToDelete}
                onDuplicate={handleDuplicate}
              />
            ))}
          </div>
        )}
      </div>

      {/* Floating Action Button to create a new template */}
      <button
        onClick={() => navigate(ROUTES.TEMPLATE_ADD)}
        aria-label="Create new template"
        className="
          fixed right-5 z-40
          bottom-[calc(4.5rem+env(safe-area-inset-bottom)+1rem)]
          w-14 h-14
          bg-primary-600 hover:bg-primary-700
          text-white
          rounded-2xl
          shadow-float
          flex items-center justify-center
          active:scale-90
          transition-all duration-200
          animate-scale-in
        "
      >
        <MdAdd className="text-3xl" />
      </button>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={templateToDelete !== null}
        onClose={() => setTemplateToDelete(null)}
        onConfirm={handleDeleteConfirm}
        isLoading={isDeleting}
        title="Delete Template"
        message={
          templateToDelete
            ? `Are you sure you want to delete the template "${templateToDelete.name}"? This will not affect existing customer maintenance records that were created using this template.`
            : ''
        }
        confirmLabel="Delete Template"
        variant="danger"
      />
    </>
  )
}
