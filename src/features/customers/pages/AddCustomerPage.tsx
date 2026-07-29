import { useState }      from 'react'
import { useNavigate }   from 'react-router'
import { MdSave }        from 'react-icons/md'

import { useCustomerForm } from '../hooks/useCustomerForm'
import { useCustomers }    from '../hooks/useCustomers'
import { CustomerForm }    from '../components/CustomerForm'
import { TopHeader }       from '@/layouts/TopHeader'
import { Button }          from '@/components/ui/Button'
import { ROUTES }          from '@/routes/routes.constants'
import { useLanguage }     from '@/hooks/useLanguage'

/**
 * AddCustomerPage — full-screen form for creating a new customer.
 *
 * Flow:
 *  1. User fills out CustomerForm
 *  2. On submit → addCustomer() → navigate to customer detail
 *  3. On error → show validation feedback inline
 *
 * The form validation is handled by React Hook Form + Zod.
 * The save button is disabled until the form is valid.
 */
export default function AddCustomerPage() {
  const navigate    = useNavigate()
  const { t }       = useLanguage()
  const { addCustomer } = useCustomers()
  const form        = useCustomerForm()
  const [isSaving, setIsSaving] = useState(false)

  const { handleSubmit, formState: { isDirty } } = form

  const onSubmit = handleSubmit((values: any) => {
    setIsSaving(true)
    try {
      const customer = addCustomer({
        ...values,
        maintenanceInterval: Number(values.maintenanceInterval),
        maintenancePrice: Number(values.maintenancePrice) || 0,
        paidAmount: Number(values.paidAmount) || 0,
        remainingAmount: Number(values.remainingAmount) || 0,
      })
      navigate(ROUTES.customerDetail(customer.id), { replace: true })
    } finally {
      setIsSaving(false)
    }
  })

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <TopHeader
        title={t('addCustomerTitle')}
        showBack
        rightAction={
          <button
            onClick={onSubmit}
            disabled={!isDirty || isSaving}
            aria-label={t('saveCustomer')}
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
          <CustomerForm form={form} />

          {/* Save button — prominent, always visible at bottom */}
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
              {t('saveCustomer')}
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}
