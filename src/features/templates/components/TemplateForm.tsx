import { useFieldArray, type UseFormReturn } from 'react-hook-form'
import { Input, Textarea, Button } from '@/components/ui'
import type { TemplateSchemaValues } from '../schemas/template.schema'
import { MdAdd, MdDelete, MdDragHandle } from 'react-icons/md'

interface TemplateFormProps {
  form: UseFormReturn<TemplateSchemaValues>
}

/**
 * TemplateForm — Allows managing name, description, and list of items in a template.
 *
 * Uses `useFieldArray` to dynamically add, delete, and edit checklist items.
 */
export function TemplateForm({ form }: TemplateFormProps) {
  const {
    register,
    formState: { errors },
    control,
  } = form

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'items',
  })

  return (
    <div className="flex flex-col gap-5">
      {/* ── Section: Template Basics ───────────────────────────────── */}
      <section className="flex flex-col gap-4">
        <Input
          label="Template Name"
          placeholder="e.g. 5-Stage Water Filter"
          error={errors.name?.message}
          {...register('name')}
        />
        <Textarea
          label="Description"
          placeholder="Brief summary of what this template checks (optional)"
          rows={2}
          error={errors.description?.message}
          {...register('description')}
        />
      </section>

      {/* ── Section: Checklist Items ───────────────────────────────── */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            Checklist Items ({fields.length})
          </h3>
          {errors.items?.message && (
            <span className="text-xs text-danger-600 dark:text-danger-400" role="alert">
              {errors.items.message}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-3">
          {fields.map((field, index) => {
            const itemError = errors.items?.[index]?.label?.message

            return (
              <div
                key={field.id}
                className="flex items-start gap-2 bg-slate-50 dark:bg-slate-800/40 p-3 rounded-2xl border border-slate-100 dark:border-slate-800 animate-slide-up"
              >
                {/* Drag handle icon (visual indicator only for now) */}
                <div className="text-slate-300 dark:text-slate-600 mt-3 text-lg shrink-0 cursor-grab">
                  <MdDragHandle />
                </div>

                <div className="flex-1">
                  <Input
                    placeholder={`e.g. Check Filter Stage ${index + 1}`}
                    error={itemError}
                    {...register(`items.${index}.label` as const)}
                  />
                  {/* Hidden order input */}
                  <input
                    type="hidden"
                    value={index}
                    {...register(`items.${index}.order` as const, { valueAsNumber: true })}
                  />
                </div>

                {/* Remove button */}
                <button
                  type="button"
                  onClick={() => remove(index)}
                  disabled={fields.length === 1}
                  aria-label={`Remove item ${index + 1}`}
                  className="
                    w-11 h-11 rounded-2xl flex items-center justify-center shrink-0
                    text-danger-500 hover:bg-danger-50 dark:hover:bg-red-900/10
                    disabled:opacity-40 disabled:hover:bg-transparent
                    transition-all duration-150 active:scale-90
                  "
                >
                  <MdDelete className="text-xl" />
                </button>
              </div>
            )
          })}
        </div>

        {/* Append button */}
        <Button
          type="button"
          variant="outline"
          fullWidth
          leftIcon={<MdAdd className="text-xl" />}
          onClick={() => append({ label: '', order: fields.length })}
        >
          Add Item
        </Button>
      </section>
    </div>
  )
}
