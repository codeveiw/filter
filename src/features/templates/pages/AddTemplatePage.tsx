import { useState } from 'react'
import { useNavigate } from 'react-router'
import { MdSave } from 'react-icons/md'

import { useTemplateForm } from '../hooks/useTemplateForm'
import { useTemplates } from '../hooks/useTemplates'
import { TemplateForm } from '../components/TemplateForm'
import { TopHeader } from '@/layouts/TopHeader'
import { Button } from '@/components/ui/Button'
import { ROUTES } from '@/routes/routes.constants'

/**
 * AddTemplatePage — Creates a new maintenance checklist template.
 */
export default function AddTemplatePage() {
  const navigate = useNavigate()
  const { addTemplate } = useTemplates()
  const form = useTemplateForm()
  const [isSaving, setIsSaving] = useState(false)

  const { handleSubmit, formState: { isDirty } } = form

  const onSubmit = handleSubmit((values) => {
    setIsSaving(true)
    try {
      addTemplate(values)
      navigate(ROUTES.TEMPLATES, { replace: true })
    } finally {
      setIsSaving(false)
    }
  })

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pb-10">
      <TopHeader
        title="Create Template"
        showBack
        rightAction={
          <button
            onClick={onSubmit}
            disabled={!isDirty || isSaving}
            aria-label="Save template"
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
              Save Template
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}
