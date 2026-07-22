import { useState }      from 'react'
import { useParams, useNavigate } from 'react-router'
import { MdSave }        from 'react-icons/md'

import { useCustomerForm } from '../hooks/useCustomerForm'
import { useCustomers }    from '../hooks/useCustomers'
import { CustomerForm }    from '../components/CustomerForm'
import { TopHeader }       from '@/layouts/TopHeader'
import { Button }          from '@/components/ui/Button'
import { ErrorState }      from '@/components/ui/ErrorState'
import { ROUTES }          from '@/routes/routes.constants'
import { useLanguage }     from '@/hooks/useLanguage'

/**
 * CustomerEditPage — pre-fills CustomerForm with existing customer data.
 *
 * Flow:
 *  1. Extract :id from URL params
 *  2. Look up customer in context
 *  3. Pre-fill useCustomerForm with existing values
 *  4. On submit → updateCustomer() → navigate back to detail
 */
export default function CustomerEditPage() {
  const { id }      = useParams<{ id: string }>()
  const navigate    = useNavigate()
  const { t }       = useLanguage()
  const { customers, updateCustomer } = useCustomers()
  const [isSaving, setIsSaving] = useState(false)

  // Find the customer — show error if not found
  const customer = customers.find((c) => c.id === id)

  const form = useCustomerForm({ defaultValues: customer })
  const { handleSubmit, formState: { isDirty } } = form

  if (!customer) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        <TopHeader title={t('editCustomerTitle')} showBack />
        <ErrorState
          title={t('customerNotFound')}
          message={t('customerNotFoundMsg')}
          onRetry={() => navigate(ROUTES.CUSTOMERS, { replace: true })}
          retryLabel={t('backToCustomers')}
        />
      </div>
    )
  }

  const onSubmit = handleSubmit((values) => {
    if (!id) return
    setIsSaving(true)
    try {
      updateCustomer(id, {
        ...values,
        maintenanceInterval: Number(values.maintenanceInterval),
      })
      navigate(ROUTES.customerDetail(id), { replace: true })
    } finally {
      setIsSaving(false)
    }
  })

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <TopHeader
        title={t('editCustomerTitle')}
        subtitle={customer.name}
        showBack
        rightAction={
          <button
            onClick={onSubmit}
            disabled={!isDirty || isSaving}
            aria-label={t('saveChanges')}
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
              {t('saveChanges')}
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}
