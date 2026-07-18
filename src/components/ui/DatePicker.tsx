import { forwardRef, type InputHTMLAttributes } from 'react'
import { MdCalendarToday } from 'react-icons/md'

// ─── Types ────────────────────────────────────────────────────────────────────

interface DatePickerProps extends InputHTMLAttributes<HTMLInputElement> {
  label?:      string
  error?:      string
  helperText?: string
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * DatePicker — native date input styled consistently with the Input component.
 *
 * Uses the browser's native date picker for best Android compatibility.
 * Native pickers are OS-level, accessible, and work completely offline.
 *
 * Value format: 'yyyy-MM-dd' (matches our ISODateString type)
 *
 * @example
 * <DatePicker
 *   label="Installation Date"
 *   error={errors.installationDate?.message}
 *   {...register('installationDate')}
 * />
 */
export const DatePicker = forwardRef<HTMLInputElement, DatePickerProps>(
  ({ label, error, helperText, className = '', id, ...rest }, ref) => {
    const inputId  = id ?? `date-${label?.toLowerCase().replace(/\s+/g, '-') ?? Math.random()}`
    const hasError = Boolean(error)

    return (
      <div className="flex flex-col gap-1.5">

        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            {label}
          </label>
        )}

        <div className="relative flex items-center">
          {/* Calendar icon — decorative */}
          <span className="absolute left-3 text-slate-400 dark:text-slate-500 text-xl pointer-events-none z-10">
            <MdCalendarToday />
          </span>

          <input
            ref={ref}
            type="date"
            id={inputId}
            className={[
              'w-full h-11 text-sm rounded-2xl pl-10 pr-4',
              'bg-white dark:bg-slate-800',
              'text-slate-900 dark:text-white',
              'border',
              hasError
                ? 'border-danger-500 dark:border-danger-400'
                : 'border-slate-200 dark:border-slate-700',
              'outline-none',
              'focus:ring-2',
              hasError ? 'focus:ring-danger-500/30' : 'focus:ring-primary-500/30',
              'focus:border-primary-500 dark:focus:border-primary-400',
              'transition-all duration-150',
              'disabled:opacity-50',
              // Native date input color on dark mode
              '[color-scheme:light] dark:[color-scheme:dark]',
              className,
            ].join(' ')}
            aria-invalid={hasError}
            aria-describedby={error ? `${inputId}-error` : undefined}
            {...rest}
          />
        </div>

        {error && (
          <p
            id={`${inputId}-error`}
            className="text-xs text-danger-600 dark:text-danger-400"
            role="alert"
          >
            {error}
          </p>
        )}

        {helperText && !error && (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {helperText}
          </p>
        )}
      </div>
    )
  }
)

DatePicker.displayName = 'DatePicker'
