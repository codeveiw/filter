import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router'
import { ROUTES } from './routes.constants'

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

// Customer sub-pages
const AddCustomerPage    = lazy(() => import('@/features/customers/pages/AddCustomerPage'))
const CustomerDetailPage = lazy(() => import('@/features/customers/pages/CustomerDetailPage'))
const CustomerEditPage   = lazy(() => import('@/features/customers/pages/CustomerEditPage'))

// Template sub-pages
const AddTemplatePage    = lazy(() => import('@/features/templates/pages/AddTemplatePage'))
const TemplateEditPage   = lazy(() => import('@/features/templates/pages/TemplateEditPage'))

// 404 page
const NotFoundPage = lazy(() => import('@/features/dashboard/pages/NotFoundPage'))

// ─── Page Suspense wrapper ────────────────────────────────────────────────────

/**
 * PageLoader — minimal full-screen spinner shown while a lazy chunk loads.
 * Kept ultra-simple: just a centered blue spinner.
 * The real LoadingSpinner component is built in Step 5.
 */
function PageLoader() {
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
        <p className="text-sm text-slate-500 dark:text-slate-400">Loading…</p>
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
          {/* Add template */}
          <Route
            path={ROUTES.TEMPLATE_ADD}
            element={<AddTemplatePage />}
          />
          {/* Template edit */}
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
