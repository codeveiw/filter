/**
 * Root App component.
 *
 * Responsibilities:
 * - Wrap the app in all required Providers (theme, router, query client)
 * - Render the top-level router
 *
 * Providers are kept in providers.tsx for separation of concerns.
 * Router config lives in routes/AppRouter.tsx.
 */

import { useEffect } from 'react'
import { AppProviders } from './providers'
import { AppRouter } from '@/routes/AppRouter'
import { notificationService } from '@/services/notifications/notificationService'

export function App() {
  useEffect(() => {
    // Request permission on app mount (startup)
    notificationService.requestPermission()
  }, [])

  return (
    <AppProviders>
      <AppRouter />
    </AppProviders>
  )
}
