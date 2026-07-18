// ─── Types ────────────────────────────────────────────────────────────────────

type SpinnerSize = 'sm' | 'md' | 'lg' | 'xl'
type SpinnerColor = 'primary' | 'white' | 'slate'

interface LoadingSpinnerProps {
  size?:      SpinnerSize
  color?:     SpinnerColor
  label?:     string
  /** Centers the spinner in its container */
  centered?:  boolean
  /** Full-screen overlay mode */
  fullScreen?: boolean
}

// ─── Style maps ───────────────────────────────────────────────────────────────

const SIZE_STYLES: Record<SpinnerSize, string> = {
  sm: 'w-4 h-4 border-2',
  md: 'w-8 h-8 border-[3px]',
  lg: 'w-12 h-12 border-4',
  xl: 'w-16 h-16 border-4',
}

const COLOR_STYLES: Record<SpinnerColor, string> = {
  primary: 'border-primary-200 border-t-primary-600',
  white:   'border-white/30 border-t-white',
  slate:   'border-slate-200 dark:border-slate-700 border-t-slate-500 dark:border-t-slate-400',
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * LoadingSpinner — circular indeterminate progress indicator.
 *
 * @example
 * // Inline
 * <LoadingSpinner size="sm" color="white" />
 *
 * // Full screen overlay
 * <LoadingSpinner size="lg" centered fullScreen label="Loading customers…" />
 */
export function LoadingSpinner({
  size       = 'md',
  color      = 'primary',
  label,
  centered   = false,
  fullScreen = false,
}: LoadingSpinnerProps) {
  const spinner = (
    <div className={centered || fullScreen ? 'flex flex-col items-center gap-3' : 'inline-flex'}>
      <div
        role="status"
        aria-label={label ?? 'Loading'}
        className={[
          'rounded-full animate-spin',
          SIZE_STYLES[size],
          COLOR_STYLES[color],
        ].join(' ')}
      />
      {label && (
        <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
      )}
    </div>
  )

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
        {spinner}
      </div>
    )
  }

  if (centered) {
    return (
      <div className="flex items-center justify-center py-16">
        {spinner}
      </div>
    )
  }

  return spinner
}
