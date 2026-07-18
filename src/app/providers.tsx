import type { ReactNode } from 'react'
import { BrowserRouter } from 'react-router'
import { ThemeProvider, LanguageProvider } from '@/hooks'
import { CustomerProvider } from '@/features/customers/hooks/useCustomers'
import { TemplateProvider } from '@/features/templates/hooks/useTemplates'

interface AppProvidersProps {
  children: ReactNode
}

/**
 * AppProviders — all global context providers in one place.
 *
 * Order matters — providers lower in the tree can access higher ones.
 * BrowserRouter wraps all others so hooks like useNavigate work anywhere.
 *
 * Provider stack:
 *  BrowserRouter
 *    └─ ThemeProvider      (dark/light mode)
 *         └─ LanguageProvider   (multilingual ar/en)
 *              └─ CustomerProvider  (customer CRUD state)
 *                   └─ TemplateProvider (maintenance templates)
 *                        └─ children (the app)
 */
export function AppProviders({ children }: AppProvidersProps) {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <LanguageProvider>
          <CustomerProvider>
            <TemplateProvider>
              {children}
            </TemplateProvider>
          </CustomerProvider>
        </LanguageProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}
