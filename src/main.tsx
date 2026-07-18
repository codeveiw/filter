import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/index.css'
import { App } from '@/app/App'

// ─── Mount the React application ─────────────────────────────────────────────
// StrictMode helps catch bugs during development.
// It has no impact on production builds.

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error(
    '[FilterPro] Root element #root not found in the DOM. ' +
    'Check your index.html file.'
  )
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
)
