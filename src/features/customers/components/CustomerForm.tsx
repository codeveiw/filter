import { useEffect, useMemo } from 'react'
import { useWatch, useFieldArray, type UseFormReturn } from 'react-hook-form'
import { Input, Textarea, Select, DatePicker } from '@/components/ui'
import { SERVICE_CATEGORY_OPTIONS } from '@/constants/serviceCategories'
import { MAINTENANCE_INTERVAL_OPTIONS } from '@/constants/maintenanceIntervals'
import { useLanguage } from '@/hooks/useLanguage'
import { useTemplates } from '@/features/templates/hooks/useTemplates'
import {
  MdPerson,
  MdPhone,
  MdLocationOn,
  MdBuildCircle,
  MdCheckCircle,
  MdRadioButtonUnchecked,
  MdAttachMoney,
} from 'react-icons/md'

// ─── Types ────────────────────────────────────────────────────────────────────

interface CustomerFormProps {
  /** React Hook Form methods from useCustomerForm() */
  form: UseFormReturn<any>
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * CustomerForm — reusable form body used by both AddCustomerPage and CustomerEditPage.
 *
 * It does NOT contain a submit button or handle submission —
 * that's the responsibility of the parent page.
 */
export function CustomerForm({ form }: CustomerFormProps) {
  const {
    register,
    formState: { errors },
    control,
    setValue,
    watch,
  } = form

  const { t } = useLanguage()

  // Watch serviceCategory to conditionally show customCategory field
  const serviceCategory = useWatch({ control, name: 'serviceCategory' })
  const selectedTemplateId = useWatch({ control, name: 'templateId' })
  const { templates } = useTemplates()
  const availableTemplates = useMemo(
    () => templates.filter((template) => template.category === serviceCategory),
    [templates, serviceCategory]
  )
  const selectedTemplate = useMemo(
    () => availableTemplates.find((template) => template.id === selectedTemplateId) ?? null,
    [availableTemplates, selectedTemplateId]
  )

  // Field array for cartridge items
  const { fields, replace } = useFieldArray({ control, name: 'customItems' })

  // When template changes, populate customItems from template
  useEffect(() => {
    if (serviceCategory && selectedTemplateId && availableTemplates.length === 0) {
      setValue('templateId', '')
    }
  }, [serviceCategory, selectedTemplateId, availableTemplates, setValue])

  // Auto-calculate remaining amount when maintenance price or paid amount changes
  const maintenancePrice = useWatch({ control, name: 'maintenancePrice' })
  const paidAmount = useWatch({ control, name: 'paidAmount' })

  useEffect(() => {
    const price = Number(maintenancePrice) || 0
    const paid = Number(paidAmount) || 0
    const remaining = Math.max(0, price - paid)
    setValue('remainingAmount', remaining, { shouldDirty: true })
  }, [maintenancePrice, paidAmount, setValue])

  useEffect(() => {
    if (selectedTemplate) {
      setValue('maintenanceInterval', selectedTemplate.defaultMaintenanceInterval, {
        shouldValidate: true,
        shouldDirty: true,
      })
      // Populate cartridge items from template
      replace(
        selectedTemplate.items.map((item) => ({
          id: item.id,
          label: item.label,
          enabled: true,
          nextReplacementDate: '',
        }))
      )
    } else {
      replace([])
    }
  }, [selectedTemplate, setValue, replace])

  const customItems = watch('customItems')

  return (
    <div className="flex flex-col gap-5">

      {/* ── Section: Personal Info ────────────────────────────────── */}
      <section>
        <SectionTitle>{t('personalInfo')}</SectionTitle>
        <div className="flex flex-col gap-4">
          <Input
            label={t('fullName')}
            placeholder={t('namePlaceholder')}
            leftIcon={<MdPerson />}
            error={errors.name?.message as string}
            autoComplete="name"
            {...register('name')}
          />
          <Input
            label={t('phoneNumber')}
            placeholder={t('phonePlaceholder')}
            leftIcon={<MdPhone />}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            error={errors.phone?.message as string}
            {...register('phone')}
          />
          <Input
            label={t('address')}
            placeholder={t('addressPlaceholder')}
            leftIcon={<MdLocationOn />}
            error={errors.address?.message as string}
            {...register('address')}
          />
          <Input
            label={t('maintenancePrice')}
            placeholder="0"
            type="number"
            inputMode="decimal"
            leftIcon={<MdAttachMoney />}
            error={errors.maintenancePrice?.message as string}
            {...register('maintenancePrice', { valueAsNumber: true })}
          />
          <Input
            label={t('paidAmount')}
            placeholder="0"
            type="number"
            inputMode="decimal"
            leftIcon={<MdAttachMoney />}
            error={errors.paidAmount?.message as string}
            {...register('paidAmount', { valueAsNumber: true })}
          />
          <Input
            label={t('remainingAmount')}
            placeholder="0"
            type="number"
            inputMode="decimal"
            leftIcon={<MdAttachMoney />}
            error={errors.remainingAmount?.message as string}
            readOnly
            {...register('remainingAmount', { valueAsNumber: true })}
          />
        </div>
      </section>

      {/* ── Section: Service ─────────────────────────────────────── */}
      <section>
        <SectionTitle>{t('serviceDetails')}</SectionTitle>
        <div className="flex flex-col gap-4">
          <Select
            label={t('serviceCategory')}
            options={SERVICE_CATEGORY_OPTIONS.map((o) => {
              let label = o.label as string
              if (o.value === 'water_filter') label = t('waterFilter')
              else if (o.value === 'air_conditioner') label = t('ac')
              else if (o.value === 'custom') label = t('custom')
              return { value: o.value, label: label as string }
            })}
            placeholder={t('selectCategory')}
            error={errors.serviceCategory?.message as string}
            {...register('serviceCategory')}
          />

          {serviceCategory && (
            <Select
              label={t('templateLabel')}
              options={[
                { value: '', label: t('noTemplate') },
                ...availableTemplates.map((template) => ({
                  value: template.id,
                  label: template.name,
                })),
              ]}
              helperText={
                availableTemplates.length === 0
                  ? t('noTemplatesAvailable')
                  : t('checklistHelperText')
              }
              error={errors.templateId?.message as string}
              {...register('templateId')}
            />
          )}

          {/* Custom category — only shown when 'custom' is selected */}
          {serviceCategory === 'custom' && (
            <Input
              label={t('customServiceName')}
              placeholder={t('customServicePlaceholder')}
              leftIcon={<MdBuildCircle />}
              error={errors.customCategory?.message as string}
              {...register('customCategory')}
            />
          )}

          <DatePicker
            label={t('installationDate')}
            error={errors.installationDate?.message as string}
            helperText={t('installationHelperText')}
            {...register('installationDate')}
          />

          <Select
            label={t('maintenanceInterval')}
            options={MAINTENANCE_INTERVAL_OPTIONS.map((o) => ({
              value: String(o.value),
              label: t(o.translationKey),
            }))}
            placeholder={t('selectInterval')}
            error={errors.maintenanceInterval?.message as string}
            helperText={selectedTemplate ? `${t('templateDefaultInterval')} ${selectedTemplate.defaultMaintenanceInterval} ${t('monthsCountPlural', { count: selectedTemplate.defaultMaintenanceInterval })}` : t('intervalHelperText')}
            disabled={Boolean(selectedTemplate)}
            {...register('maintenanceInterval')}
          />
        </div>
      </section>

      {/* ── Section: Cartridge Items (shown only when template is selected) ── */}
      {fields.length > 0 && (
        <section>
          <SectionTitle>{t('checklistItems')} ({fields.length})</SectionTitle>
          <div className="flex flex-col gap-3">
            {fields.map((field, index) => {
              const item = customItems[index]
              const isEnabled = item?.enabled ?? true
              return (
                <div
                  key={field.id}
                  className="rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
                >
                  {/* Header row: name + toggle */}
                  <div className="flex items-center gap-3 px-4 py-3">
                    <span className="text-primary-500 text-xl shrink-0">
                      <MdBuildCircle />
                    </span>
                    <div className="flex-1">
                      <span className="text-sm font-semibold text-slate-800 dark:text-white block">
                        {item?.label || field.id}
                      </span>
                      {isEnabled && item?.nextReplacementDate && (
                        <span className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 block">
                          التاريخ القادم: {item.nextReplacementDate}
                        </span>
                      )}
                    </div>
                    {/* Toggle: شمعة / لا يوجد */}
                    <div className="flex bg-slate-50 dark:bg-slate-850 p-0.5 rounded-xl border border-slate-100 dark:border-slate-800 shrink-0">
                      <button
                        type="button"
                        onClick={() => setValue(`customItems.${index}.enabled`, true, { shouldDirty: true })}
                        className={[
                          'flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg transition-all',
                          isEnabled
                            ? 'bg-primary-600 text-white shadow-sm'
                            : 'text-slate-500 dark:text-slate-400',
                        ].join(' ')}
                      >
                        <MdCheckCircle className="text-sm" />
                        {t('itemEnabled')}
                      </button>
                      <button
                        type="button"
                        onClick={() => setValue(`customItems.${index}.enabled`, false, { shouldDirty: true })}
                        className={[
                          'flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg transition-all',
                          !isEnabled
                            ? 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm'
                            : 'text-slate-400 dark:text-slate-500',
                        ].join(' ')}
                      >
                        <MdRadioButtonUnchecked className="text-sm" />
                        {t('itemDisabled')}
                      </button>
                    </div>
                  </div>

                  {/* Date picker — only shown when enabled */}
                  {isEnabled && (
                    <div className="px-4 pb-4 border-t border-slate-50 dark:border-slate-800 pt-3">
                      <DatePicker
                        label={t('nextService')}
                        {...register(`customItems.${index}.nextReplacementDate`)}
                      />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>
      )}

      {/* ── Section: Notes ───────────────────────────────────────── */}
      <section>
        <SectionTitle>{t('additionalNotes')}</SectionTitle>
        <Textarea
          label={t('notes')}
          placeholder={t('notesFormPlaceholder')}
          rows={3}
          error={errors.notes?.message as string}
          helperText={t('notesHelperText')}
          {...register('notes')}
        />
      </section>

    </div>
  )
}

// ─── Section title helper ─────────────────────────────────────────────────────

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-3">
      {children}
    </h3>
  )
}

