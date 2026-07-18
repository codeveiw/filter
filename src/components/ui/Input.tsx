import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?:      string
  error?:      string
  helperText?: string
  leftIcon?:   ReactNode
  rightIcon?:  ReactNode
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Input — styled text input with label, error, helper, and icon slots.
 *
 * Integrates with React Hook Form via forwardRef.
 * Shows red border + error message when `error` prop is set.
 *
 * @example
 * <Input
 *   label="Customer Name"
 *   placeholder="Enter full name"
 *   leftIcon={<MdPerson />}
 *   error={errors.name?.message}
 *   {...register('name')}
 * />
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      className = '',
      id,
      ...rest
    },
    ref
  ) => {
    // Generate a stable ID for label→input association
    const inputId = id ?? `input-${label?.toLowerCase().replace(/\s+/g, '-') ?? Math.random()}`

    const hasError = Boolean(error)

    return (
      <div className="flex flex-col gap-1.5">

        {/* Label */}
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            {label}
          </label>
        )}

        {/* Input wrapper */}
        <div className="relative flex items-center">

          {/* Left icon */}
          {leftIcon && (
            <span className="absolute left-3 text-slate-400 dark:text-slate-500 text-xl pointer-events-none">
              {leftIcon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            className={[
              // Base
              'w-full h-11 text-sm rounded-2xl',
              'bg-white dark:bg-slate-800',
              'text-slate-900 dark:text-white',
              'placeholder:text-slate-400 dark:placeholder:text-slate-500',
              // Border
              'border',
              hasError
                ? 'border-danger-500 dark:border-danger-400'
                : 'border-slate-200 dark:border-slate-700',
              // Focus ring
              'outline-none',
              'focus:ring-2',
              hasError
                ? 'focus:ring-danger-500/30'
                : 'focus:ring-primary-500/30',
              'focus:border-primary-500 dark:focus:border-primary-400',
              // Padding (accounts for icons)
              leftIcon  ? 'pl-10' : 'pl-4',
              rightIcon ? 'pr-10' : 'pr-4',
              // Transition
              'transition-all duration-150',
              // Disabled
              'disabled:opacity-50 disabled:bg-slate-50 dark:disabled:bg-slate-900',
              className,
            ].join(' ')}
            aria-invalid={hasError}
            aria-describedby={
              error       ? `${inputId}-error`  :
              helperText  ? `${inputId}-helper` :
              undefined
            }
            {...rest}
          />

          {/* Right icon */}
          {rightIcon && (
            <span className="absolute right-3 text-slate-400 dark:text-slate-500 text-xl pointer-events-none">
              {rightIcon}
            </span>
          )}
        </div>

        {/* Error message */}
        {error && (
          <p
            id={`${inputId}-error`}
            className="text-xs text-danger-600 dark:text-danger-400 flex items-center gap-1"
            role="alert"
          >
            {error}
          </p>
        )}

        {/* Helper text */}
        {helperText && !error && (
          <p
            id={`${inputId}-helper`}
            className="text-xs text-slate-500 dark:text-slate-400"
          >
            {helperText}
          </p>
        )}

      </div>
    )
  }
)

Input.displayName = 'Input'
