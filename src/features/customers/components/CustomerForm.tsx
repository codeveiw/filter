import { useWatch, type UseFormReturn } from 'react-hook-form'
import {
  Input,
  Textarea,
  Select,
  DatePicker,
} from '@/components/ui'
import type { CustomerSchemaValues } from '../schemas/customer.schema'
import { SERVICE_CATEGORY_OPTIONS } from '@/constants/serviceCategories'
import { MAINTENANCE_INTERVAL_OPTIONS } from '@/constants/maintenanceIntervals'
import { useTemplates } from '@/features/templates/hooks/useTemplates'
import {
  MdPerson,
  MdPhone,
  MdLocationOn,
  MdBuildCircle,
  MdNotes,
} from 'react-icons/md'

// ─── Types ────────────────────────────────────────────────────────────────────

interface CustomerFormProps {
  /** React Hook Form methods from useCustomerForm() */
  form: UseFormReturn<CustomerSchemaValues>
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * CustomerForm — reusable form body used by both AddCustomerPage and CustomerEditPage.
 *
 * It does NOT contain a submit button or handle submission —
 * that's the responsibility of the parent page.
 *
 * This keeps the form purely presentational and reusable.
 *
 * Fields:
 *  - Name
 *  - Phone
 *  - Address
 *  - Service Category  → shows Custom field when 'custom' selected
 *  - Installation Date
 *  - Maintenance Interval
 *  - Notes
 */
export function CustomerForm({ form }: CustomerFormProps) {
  const {
    register,
    formState: { errors },
    control,
  } = form

  const { templates } = useTemplates()

  // Watch serviceCategory to conditionally show customCategory field
  const serviceCategory = useWatch({ control, name: 'serviceCategory' })

  return (
    <div className="flex flex-col gap-5">

      {/* ── Section: Personal Info ────────────────────────────────── */}
      <section>
        <SectionTitle>Personal Information</SectionTitle>
        <div className="flex flex-col gap-4">
          <Input
            label="Full Name"
            placeholder="e.g. Ahmed Mohamed"
            leftIcon={<MdPerson />}
            error={errors.name?.message}
            autoComplete="name"
            {...register('name')}
          />
          <Input
            label="Phone Number"
            placeholder="e.g. 01012345678"
            leftIcon={<MdPhone />}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            error={errors.phone?.message}
            {...register('phone')}
          />
          <Input
            label="Address"
            placeholder="e.g. 15 Tahrir St, Cairo"
            leftIcon={<MdLocationOn />}
            error={errors.address?.message}
            {...register('address')}
          />
        </div>
      </section>

      {/* ── Section: Service ─────────────────────────────────────── */}
      <section>
        <SectionTitle>Service Details</SectionTitle>
        <div className="flex flex-col gap-4">
          <Select
            label="Service Category"
            options={SERVICE_CATEGORY_OPTIONS.map((o) => ({
              value: o.value,
              label: o.label,
            }))}
            placeholder="Select a category"
            error={errors.serviceCategory?.message}
            {...register('serviceCategory')}
          />

          {/* Custom category — only shown when 'custom' is selected */}
          {serviceCategory === 'custom' && (
            <Input
              label="Custom Service Name"
              placeholder="e.g. Water Softener"
              leftIcon={<MdBuildCircle />}
              error={errors.customCategory?.message}
              {...register('customCategory')}
            />
          )}

          <DatePicker
            label="Installation Date"
            error={errors.installationDate?.message}
            helperText="The date the equipment was installed"
            {...register('installationDate')}
          />

          <Select
            label="Maintenance Interval"
            options={MAINTENANCE_INTERVAL_OPTIONS.map((o) => ({
              value: String(o.value),
              label: o.label,
            }))}
            placeholder="Select interval"
            error={errors.maintenanceInterval?.message}
            helperText="How often this customer needs service"
            {...register('maintenanceInterval')}
          />

          <Select
            label="Maintenance Checklist Template"
            options={templates.map((t) => ({
              value: t.id,
              label: t.name,
            }))}
            placeholder="No template (checklist-free)"
            error={errors.templateId?.message}
            helperText="Link a template to auto-populate checklist items during visits"
            {...register('templateId')}
          />
        </div>
      </section>

      {/* ── Section: Notes ───────────────────────────────────────── */}
      <section>
        <SectionTitle>Additional Notes</SectionTitle>
        <Textarea
          label="Notes"
          placeholder="e.g. 5-stage RO system, customer prefers morning visits…"
          rows={3}
          leftIcon={undefined}
          error={errors.notes?.message}
          helperText="Optional notes about the customer or equipment"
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
