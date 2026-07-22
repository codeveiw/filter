import { useNavigate } from 'react-router'
import { MdPerson, MdPhone, MdLocationOn, MdAttachMoney, MdEdit, MdDelete } from 'react-icons/md'
import { useCustomers } from '../hooks/useCustomers'
import { useLanguage } from '@/hooks/useLanguage'
import { TopHeader } from '@/layouts/TopHeader'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { ROUTES } from '@/routes/routes.constants'
import { formatPhone } from '@/utils/formatUtils'
import { useState } from 'react'

export default function CustomerTablePage() {
  const navigate = useNavigate()
  const { t, language } = useLanguage()
  const { customers, deleteCustomer } = useCustomers()
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [customerToDelete, setCustomerToDelete] = useState<string | null>(null)

  const isRTL = language === 'ar'

  const handleDelete = () => {
    if (customerToDelete) {
      deleteCustomer(customerToDelete)
      setIsDeleteOpen(false)
      setCustomerToDelete(null)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <TopHeader
        title={t('customersTable')}
        showBack
        onBack={() => navigate(ROUTES.CUSTOMERS)}
      />

      <div className="px-4 py-5" dir={isRTL ? 'rtl' : 'ltr'}>
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700">
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                    {t('name')}
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                    {t('phone')}
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                    {t('address')}
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                    {t('maintenancePrice')}
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                    {t('paidAmount')}
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                    {t('remainingAmount')}
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                    {t('actions')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {customers.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                      {t('noCustomers')}
                    </td>
                  </tr>
                ) : (
                  customers.map((customer) => (
                    <tr
                      key={customer.id}
                      className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <td className="px-4 py-3 text-sm font-medium text-slate-900 dark:text-white">
                        <div className="flex items-center gap-2">
                          <MdPerson className="text-primary-500" />
                          {customer.name}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">
                        <div className="flex items-center gap-2">
                          <MdPhone className="text-slate-400" />
                          {formatPhone(customer.phone)}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">
                        <div className="flex items-center gap-2">
                          <MdLocationOn className="text-slate-400" />
                          <span className="max-w-[150px] truncate">{customer.address}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">
                        <div className="flex items-center gap-2">
                          <MdAttachMoney className="text-slate-400" />
                          {customer.maintenancePrice || 0}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">
                        <div className="flex items-center gap-2">
                          <MdAttachMoney className="text-green-500" />
                          {customer.paidAmount || 0}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">
                        <div className="flex items-center gap-2">
                          <MdAttachMoney className={(customer.remainingAmount ?? 0) > 0 ? 'text-orange-500' : 'text-green-500'} />
                          {customer.remainingAmount ?? 0}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <div className="flex items-center gap-2 justify-end">
                          <button
                            onClick={() => navigate(ROUTES.customerEdit(customer.id))}
                            className="p-2 text-primary-600 hover:bg-primary-50 dark:text-primary-400 dark:hover:bg-slate-700 rounded-lg transition-colors"
                            title={t('edit')}
                          >
                            <MdEdit className="text-lg" />
                          </button>
                          <button
                            onClick={() => {
                              setCustomerToDelete(customer.id)
                              setIsDeleteOpen(true)
                            }}
                            className="p-2 text-danger-600 hover:bg-danger-50 dark:text-danger-400 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                            title={t('delete')}
                          >
                            <MdDelete className="text-lg" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={isDeleteOpen}
        onClose={() => {
          setIsDeleteOpen(false)
          setCustomerToDelete(null)
        }}
        onConfirm={handleDelete}
        title={t('deleteCustomerConfirmTitle')}
        message={t('deleteCustomerConfirmMsg', { name: customers.find(c => c.id === customerToDelete)?.name ?? '' })}
        confirmLabel={t('deleteCustomerBtn')}
        variant="danger"
      />
    </div>
  )
}
