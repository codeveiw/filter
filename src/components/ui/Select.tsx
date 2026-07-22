import { forwardRef, type SelectHTMLAttributes } from 'react'
import { MdExpandMore } from 'react-icons/md'

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SelectOption {
  value:    string | number
  label:    string
  disabled?: boolean
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?:      string
  error?:      string
  helperText?: string
  options:     SelectOption[]
  placeholder?: string
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Select — styled native dropdown with label, error, and placeholder.
 *
 * Uses a native <select> for best mobile UX — native pickers are
 * optimized for touch on Android/iOS. Custom dropdowns are slower.
 *
 * @example
 * <Select
 *   label="Service Category"
 *   options={SERVICE_CATEGORY_OPTIONS}
 *   placeholder="Select a category"
 *   error={errors.serviceCategory?.message}
 *   {...register('serviceCategory')}
 * />
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      error,
      helperText,
      options,
      placeholder,
      className = '',
      id,
      ...rest
    },
    ref
  ) => {
    const selectId = id ?? `select-${label?.toLowerCase().replace(/\s+/g, '-') ?? Math.random()}`
    const hasError  = Boolean(error)

    return (
      <div className="flex flex-col gap-1.5">

        {label && (
          <label
            htmlFor={selectId}
            className="text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            {label}
          </label>
        )}

        {/* Wrapper provides the custom arrow icon */}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            className={[
              'w-full h-11 text-sm rounded-2xl',
              // 'appearance-none',           // Keep native appearance for better mobile compatibility
              'bg-white dark:bg-slate-800',
              'text-slate-900 dark:text-white',
              'border',
              hasError
                ? 'border-danger-500 dark:border-danger-400'
                : 'border-slate-200 dark:border-slate-700',
              'pl-4 pr-10',               // Room for the custom arrow
              'outline-none',
              'focus:ring-2',
              hasError ? 'focus:ring-danger-500/30' : 'focus:ring-primary-500/30',
              'focus:border-primary-500 dark:focus:border-primary-400',
              'transition-all duration-150',
              'disabled:opacity-50 cursor-pointer',
              className,
            ].join(' ')}
            aria-invalid={hasError}
            aria-describedby={error ? `${selectId}-error` : undefined}
            {...rest}
          >
            {/* Placeholder option */}
            {placeholder && (
              <option value="">
                {placeholder}
              </option>
            )}

            {options.map((opt) => (
              <option
                key={opt.value}
                value={opt.value}
                disabled={opt.disabled}
              >
                {opt.label}
              </option>
            ))}
          </select>

          {/* Custom dropdown arrow - hide on mobile to use native picker */}
          <MdExpandMore
            className="
              absolute right-3 top-1/2 -translate-y-1/2
              text-xl text-slate-400 dark:text-slate-500
              pointer-events-none
              hidden md:block
            "
          />
        </div>

        {error && (
          <p
            id={`${selectId}-error`}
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

Select.displayName = 'Select'
