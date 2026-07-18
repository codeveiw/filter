import { forwardRef, type TextareaHTMLAttributes } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?:      string
  error?:      string
  helperText?: string
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Textarea — multi-line text input with label, error, and helper text.
 *
 * Resize is disabled (resize-none) for a consistent mobile UX.
 * Height is set via the `rows` prop (default: 3).
 *
 * @example
 * <Textarea
 *   label="Notes"
 *   placeholder="Any special instructions…"
 *   rows={4}
 *   error={errors.notes?.message}
 *   {...register('notes')}
 * />
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, helperText, className = '', id, rows = 3, ...rest }, ref) => {
    const textareaId = id ?? `textarea-${label?.toLowerCase().replace(/\s+/g, '-') ?? Math.random()}`
    const hasError   = Boolean(error)

    return (
      <div className="flex flex-col gap-1.5">

        {label && (
          <label
            htmlFor={textareaId}
            className="text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            {label}
          </label>
        )}

        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          className={[
            'w-full text-sm rounded-2xl py-3 px-4',
            'bg-white dark:bg-slate-800',
            'text-slate-900 dark:text-white',
            'placeholder:text-slate-400 dark:placeholder:text-slate-500',
            'border',
            hasError
              ? 'border-danger-500 dark:border-danger-400'
              : 'border-slate-200 dark:border-slate-700',
            'outline-none',
            'focus:ring-2',
            hasError ? 'focus:ring-danger-500/30' : 'focus:ring-primary-500/30',
            'focus:border-primary-500 dark:focus:border-primary-400',
            'resize-none',
            'transition-all duration-150',
            'disabled:opacity-50',
            className,
          ].join(' ')}
          aria-invalid={hasError}
          aria-describedby={error ? `${textareaId}-error` : undefined}
          {...rest}
        />

        {error && (
          <p
            id={`${textareaId}-error`}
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

Textarea.displayName = 'Textarea'
