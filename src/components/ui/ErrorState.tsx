import { MdErrorOutline, MdRefresh } from 'react-icons/md'
import { Button } from './Button'

// ─── Types ────────────────────────────────────────────────────────────────────

interface ErrorStateProps {
  title?:       string
  message?:     string
  onRetry?:     () => void
  retryLabel?:  string
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * ErrorState — displayed when data loading fails.
 *
 * Shows a friendly error message with an optional retry button.
 * Since the app is offline-only, errors are typically from
 * malformed localStorage data or failed operations.
 *
 * @example
 * if (error) return <ErrorState message={error} onRetry={refetch} />
 */
export function ErrorState({
  title       = 'Something went wrong',
  message     = 'An unexpected error occurred. Please try again.',
  onRetry,
  retryLabel  = 'Try Again',
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-8 text-center animate-fade-in">

      {/* Error icon */}
      <div className="
        w-20 h-20 rounded-3xl
        bg-danger-50 dark:bg-red-900/20
        flex items-center justify-center
        mb-5
      ">
        <MdErrorOutline className="text-4xl text-danger-500" />
      </div>

      <h3 className="text-base font-semibold text-slate-800 dark:text-slate-100">
        {title}
      </h3>

      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">
        {message}
      </p>

      {onRetry && (
        <div className="mt-6">
          <Button
            variant="secondary"
            leftIcon={<MdRefresh className="text-lg" />}
            onClick={onRetry}
          >
            {retryLabel}
          </Button>
        </div>
      )}
    </div>
  )
}
