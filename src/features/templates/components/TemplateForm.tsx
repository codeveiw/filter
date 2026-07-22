import { useFieldArray, useWatch, type UseFormReturn } from 'react-hook-form'
import { Input, Textarea, Button, Select } from '@/components/ui'
import type { TemplateSchemaValues } from '../schemas/template.schema'
import { MdAdd, MdDelete, MdDragHandle } from 'react-icons/md'
import { useLanguage } from '@/hooks/useLanguage'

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

  const { t } = useLanguage()

  const category = useWatch({ control, name: 'category' })

  const { fields, append, remove, move } = useFieldArray({
    control,
    name: 'items',
  })

  return (
    <div className="flex flex-col gap-5">
      {/* ── Section: Template Basics ───────────────────────────────── */}
      <section className="flex flex-col gap-4">
        <Input
          label={t('templateName')}
          placeholder={t('templateNamePlaceholder')}
          error={errors.name?.message}
          {...register('name')}
        />
        <Select
          label={t('templateCategory')}
          options={[
            { value: 'water_filter', label: t('waterFilter') },
            { value: 'air_conditioner', label: t('ac') },
            { value: 'custom', label: t('custom') },
          ]}
          error={errors.category?.message}
          {...register('category')}
        />
        <Input
          label={t('templateDefaultInterval')}
          type="number"
          min={1}
          placeholder={t('selectInterval')}
          error={errors.defaultMaintenanceInterval?.message}
          {...register('defaultMaintenanceInterval', { valueAsNumber: true })}
        />
        <Textarea
          label={t('notes')}
          placeholder={t('descriptionPlaceholder')}
          rows={2}
          error={errors.description?.message}
          {...register('description')}
        />
      </section>

      {/* ── Section: Checklist Items ───────────────────────────────── */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            {t('checklistItems')} ({fields.length})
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
                draggable
                onDragStart={(event) => event.dataTransfer.setData('text/plain', String(index))}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault()
                  const fromIndex = Number(event.dataTransfer.getData('text/plain'))
                  if (!Number.isNaN(fromIndex) && fromIndex !== index) {
                    move(fromIndex, index)
                  }
                }}
              >
                {/* Drag handle icon (visual indicator only for now) */}
                <div className="text-slate-300 dark:text-slate-600 mt-3 text-lg shrink-0 cursor-grab">
                  <MdDragHandle />
                </div>

                <div className="flex-1">
                  <Input
                    placeholder={`${t('itemLabelPlaceholder')} ${index + 1}`}
                    error={itemError}
                    {...register(`items.${index}.label` as const)}
                  />
                  {/* Hidden order input */}
                  <input
                    type="hidden"
                    value={index}
                    {...register(`items.${index}.order` as const, { valueAsNumber: true })}
                  />
                  {category === 'water_filter' && (
                    <div className="grid grid-cols-1 gap-3 mt-3">
                      <Input
                        label={t('replacementInterval')}
                        type="number"
                        min={1}
                        placeholder="Months"
                        {...register(`items.${index}.replacementIntervalMonths` as const, { valueAsNumber: true })}
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <Input
                          label={t('defaultCost')}
                          type="number"
                          min={0}
                          placeholder="EGP"
                          {...register(`items.${index}.defaultCost` as const, { valueAsNumber: true })}
                        />
                        <Input
                          label={t('defaultPrice')}
                          type="number"
                          min={0}
                          placeholder="EGP"
                          {...register(`items.${index}.defaultPrice` as const, { valueAsNumber: true })}
                        />
                      </div>
                      <Input
                        label={t('stageIcon')}
                        placeholder={t('stageIconPlaceholder')}
                        {...register(`items.${index}.icon` as const)}
                      />
                      <Input
                        label={t('stageColor')}
                        placeholder={t('stageColorPlaceholder')}
                        {...register(`items.${index}.color` as const)}
                      />
                      <Textarea
                        label={t('defaultNotes')}
                        rows={2}
                        {...register(`items.${index}.defaultNotes` as const)}
                      />
                    </div>
                  )}
                  {category === 'air_conditioner' && (
                    <div className="grid grid-cols-1 gap-3 mt-3">
                      <div className="grid grid-cols-2 gap-3">
                        <Input
                          label={t('estimatedTime')}
                          placeholder="e.g. 30 min"
                          {...register(`items.${index}.estimatedTime` as const)}
                        />
                        <Input
                          label={t('defaultCost')}
                          type="number"
                          min={0}
                          placeholder="EGP"
                          {...register(`items.${index}.defaultCost` as const, { valueAsNumber: true })}
                        />
                      </div>
                      <Textarea
                        label={t('defaultNotes')}
                        rows={2}
                        {...register(`items.${index}.defaultNotes` as const)}
                      />
                    </div>
                  )}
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
          {t('addChecklistItem')}
        </Button>
      </section>
    </div>
  )
}
