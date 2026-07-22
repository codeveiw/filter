import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router'
import { ROUTES } from './routes.constants'
import { notificationService } from '@/services/notifications/notificationService'

// ─── Layouts ─────────────────────────────────────────────────────────────────
import { MainLayout }   from '@/layouts/MainLayout'
import { DetailLayout } from '@/layouts/DetailLayout'

// ─── Lazy-loaded pages ────────────────────────────────────────────────────────
// Lazy loading = each page is a separate JS chunk.
// Only the current page's code downloads when the user navigates to it.
// This dramatically improves initial load time on Android.

// Tab pages
const DashboardPage  = lazy(() => import('@/features/dashboard/pages/DashboardPage'))
const CustomersPage  = lazy(() => import('@/features/customers/pages/CustomersPage'))
const TemplatesPage  = lazy(() => import('@/features/templates/pages/TemplatesPage'))
const SettingsPage   = lazy(() => import('@/features/settings/pages/SettingsPage'))
const NotificationsPage = lazy(() => import('@/features/notifications/pages/NotificationsPage'))

// Customer sub-pages
const AddCustomerPage    = lazy(() => import('@/features/customers/pages/AddCustomerPage'))
const CustomerDetailPage = lazy(() => import('@/features/customers/pages/CustomerDetailPage'))
const CustomerEditPage   = lazy(() => import('@/features/customers/pages/CustomerEditPage'))
const CustomerTablePage  = lazy(() => import('@/features/customers/pages/CustomerTablePage'))
const AddTemplatePage   = lazy(() => import('@/features/templates/pages/AddTemplatePage'))
const TemplateEditPage  = lazy(() => import('@/features/templates/pages/TemplateEditPage'))

// 404 page
const NotFoundPage = lazy(() => import('@/features/dashboard/pages/NotFoundPage'))


// ─── Page Suspense wrapper ────────────────────────────────────────────────────

/**
 * PageLoader — minimal full-screen spinner shown while a lazy chunk loads.
 * Kept ultra-simple: just a centered blue spinner.
 * The real LoadingSpinner component is built in Step 5.
 */
import { useLanguage } from '@/hooks/useLanguage'

function PageLoader() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
      <div className="flex flex-col items-center gap-3">
        {/* Spinner ring */}
        <div
          className="
            w-10 h-10 rounded-full border-4
            border-slate-200 dark:border-slate-700
            border-t-primary-600
            animate-spin
          "
        />
        <p className="text-sm text-slate-500 dark:text-slate-400">{t('loading')}</p>
      </div>
    </div>
  )
}

// ─── Router ───────────────────────────────────────────────────────────────────

/**
 * AppRouter — the full application route tree.
 *
 * Route hierarchy:
 *
 *   /                        → DashboardPage  (MainLayout)
 *   /customers               → CustomersPage  (MainLayout)
 *   /customers/add           → AddCustomerPage (DetailLayout)
 *   /customers/:id           → CustomerDetailPage (DetailLayout)
 *   /customers/:id/edit      → CustomerEditPage (DetailLayout)
 *   /templates               → TemplatesPage  (MainLayout)
 *   /settings                → SettingsPage   (MainLayout)
 *   /*                       → NotFoundPage   (DetailLayout)
 *
 * Layout decision:
 *  - MainLayout:   pages that live in the bottom nav tabs
 *  - DetailLayout: full-screen pages without bottom nav (detail, add, edit)
 *
 * Ordering matters:
 *  - /customers/add MUST come before /customers/:id, otherwise React Router
 *    would try to match "add" as a customer ID.
 */
export function AppRouter() {
  const navigate = useNavigate()

  useEffect(() => {
    notificationService.setupListeners(navigate)
  }, [navigate])

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>

        {/* ── Tab routes — with bottom navigation ─────────────────────── */}
        <Route element={<MainLayout />}>
          <Route
            index
            path={ROUTES.DASHBOARD}
            element={<DashboardPage />}
          />
          <Route
            path={ROUTES.CUSTOMERS}
            element={<CustomersPage />}
          />
          <Route
            path={ROUTES.TEMPLATES}
            element={<TemplatesPage />}
          />
          <Route
            path={ROUTES.SETTINGS}
            element={<SettingsPage />}
          />
          <Route
            path={ROUTES.NOTIFICATIONS}
            element={<NotificationsPage />}
          />
        </Route>

        {/* ── Detail routes — full-screen, no bottom nav ──────────────── */}
        <Route element={<DetailLayout />}>
          {/* Add customer — must be declared BEFORE :id to avoid conflict */}
          <Route
            path={ROUTES.CUSTOMER_ADD}
            element={<AddCustomerPage />}
          />
          {/* Customer detail */}
          <Route
            path={ROUTES.CUSTOMER_DETAIL}
            element={<CustomerDetailPage />}
          />
          {/* Customer edit */}
          <Route
            path={ROUTES.CUSTOMER_EDIT}
            element={<CustomerEditPage />}
          />
          {/* Customer table */}
          <Route
            path={ROUTES.CUSTOMER_TABLE}
            element={<CustomerTablePage />}
          />
          <Route
            path={ROUTES.TEMPLATE_ADD}
            element={<AddTemplatePage />}
          />
          <Route
            path={ROUTES.TEMPLATE_EDIT}
            element={<TemplateEditPage />}
          />
          {/* 404 — catch unknown paths inside the app */}
          <Route
            path="not-found"
            element={<NotFoundPage />}
          />
        </Route>

        {/* ── Catch-all — redirect unknown URLs to dashboard ───────────── */}
        <Route
          path="*"
          element={<Navigate to={ROUTES.DASHBOARD} replace />}
        />

      </Routes>
    </Suspense>
  )
}
