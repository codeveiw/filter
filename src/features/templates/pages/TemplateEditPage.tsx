import { useState } from 'react'
import { useParams, useNavigate } from 'react-router'
import { MdSave } from 'react-icons/md'

import { useTemplateForm } from '../hooks/useTemplateForm'
import { useTemplates } from '../hooks/useTemplates'
import { TemplateForm } from '../components/TemplateForm'
import { TopHeader } from '@/layouts/TopHeader'
import { Button } from '@/components/ui/Button'
import { ErrorState } from '@/components/ui/ErrorState'
import { ROUTES } from '@/routes/routes.constants'

/**
 * TemplateEditPage — Edits an existing maintenance checklist template.
 */
export default function TemplateEditPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { templates, updateTemplate } = useTemplates()
  const [isSaving, setIsSaving] = useState(false)

  const template = templates.find((t) => t.id === id)

  const form = useTemplateForm({ defaultValues: template })
  const { handleSubmit, formState: { isDirty } } = form

  if (!template) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        <TopHeader title="Edit Template" showBack />
        <ErrorState
          title="Template Not Found"
          message="This template no longer exists."
          onRetry={() => navigate(ROUTES.TEMPLATES, { replace: true })}
          retryLabel="Back to Templates"
        />
      </div>
    )
  }

  const onSubmit = handleSubmit((values) => {
    if (!id) return
    setIsSaving(true)
    try {
      updateTemplate(id, values)
      navigate(ROUTES.TEMPLATES, { replace: true })
    } finally {
      setIsSaving(false)
    }
  })

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pb-10">
      <TopHeader
        title="Edit Template"
        subtitle={template.name}
        showBack
        rightAction={
          <button
            onClick={onSubmit}
            disabled={!isDirty || isSaving}
            aria-label="Save changes"
            className="
              flex items-center justify-center
              w-9 h-9 rounded-xl
              text-primary-600 dark:text-primary-400
              hover:bg-primary-50 dark:hover:bg-slate-700
              disabled:opacity-40
              active:scale-90 transition-all duration-150
            "
          >
            <MdSave className="text-2xl" />
          </button>
        }
      />

      <form onSubmit={onSubmit} noValidate>
        <div className="px-4 py-5">
          <TemplateForm form={form} />

          <div className="mt-6">
            <Button
              type="submit"
              variant="primary"
              fullWidth
              size="lg"
              isLoading={isSaving}
              disabled={!isDirty}
              leftIcon={<MdSave className="text-xl" />}
            >
              Save Changes
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}
