import { useNavigate } from 'react-router'
import { ROUTES } from '@/routes/routes.constants'
import { MdHome, MdSearchOff } from 'react-icons/md'

/**
 * NotFoundPage — displayed when a route doesn't match any known path.
 *
 * The AppRouter catches unknown routes with:
 *   <Route path="*" element={<Navigate to="/" replace />} />
 *
 * This page is shown when navigating inside the app to an invalid
 * dynamic segment (e.g., customer ID that doesn't exist).
 */
export default function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center px-8">

      {/* Icon */}
      <div className="w-24 h-24 rounded-3xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-6">
        <MdSearchOff className="text-5xl text-slate-400 dark:text-slate-500" />
      </div>

      {/* Copy */}
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white text-center">
        Page Not Found
      </h1>
      <p className="text-slate-500 dark:text-slate-400 text-sm text-center mt-3 leading-relaxed">
        The page you're looking for doesn't exist or has been moved.
      </p>

      {/* CTA */}
      <button
        onClick={() => navigate(ROUTES.DASHBOARD, { replace: true })}
        className="
          mt-8 flex items-center gap-2
          bg-primary-600 hover:bg-primary-700
          text-white font-medium text-sm
          px-6 py-3 rounded-2xl
          active:scale-95 transition-all duration-150
          shadow-card
        "
      >
        <MdHome className="text-xl" />
        Go to Dashboard
      </button>

    </div>
  )
}
