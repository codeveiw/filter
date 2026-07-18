import type { ReactNode } from 'react'
import { Outlet } from 'react-router'

// ─── Types ───────────────────────────────────────────────────────────────────

interface DetailLayoutProps {
  /**
   * When used as a standalone wrapper (not via <Outlet>),
   * pass children directly.
   */
  children?: ReactNode
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * DetailLayout — shell for full-screen detail/edit pages.
 *
 * Differences from MainLayout:
 *  - NO bottom navigation bar
 *  - Pages provide their own <TopHeader showBack /> at the top
 *  - Content fills full height with safe bottom padding
 *
 * Usage in router:
 *   <Route element={<DetailLayout />}>
 *     <Route path="/customers/:id" element={<CustomerDetailPage />} />
 *   </Route>
 *
 * Usage as wrapper (for pages that manage their own header):
 *   <DetailLayout>
 *     <CustomerDetailPage />
 *   </DetailLayout>
 */
export function DetailLayout({ children }: DetailLayoutProps) {
  return (
    <div
      className="
        relative min-h-screen
        bg-slate-50 dark:bg-slate-900
        flex flex-col
      "
    >
      {/* Page content — either from router Outlet or direct children */}
      <main
        className="flex-1 overflow-y-auto"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        {children ?? <Outlet />}
      </main>
    </div>
  )
}
