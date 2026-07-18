import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline'
type ButtonSize    = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:   ButtonVariant
  size?:      ButtonSize
  /** Show a spinner and disable interaction */
  isLoading?: boolean
  /** Icon shown to the left of the label */
  leftIcon?:  ReactNode
  /** Icon shown to the right of the label */
  rightIcon?: ReactNode
  /** Makes the button fill its container width */
  fullWidth?: boolean
}

// ─── Style maps ───────────────────────────────────────────────────────────────

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    'bg-primary-600 text-white hover:bg-primary-700 active:bg-primary-800 ' +
    'dark:bg-primary-500 dark:hover:bg-primary-600 ' +
    'shadow-card',
  secondary:
    'bg-slate-100 text-slate-700 hover:bg-slate-200 active:bg-slate-300 ' +
    'dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600',
  danger:
    'bg-danger-600 text-white hover:bg-danger-700 active:bg-danger-800 ' +
    'dark:bg-danger-500 dark:hover:bg-danger-600',
  ghost:
    'bg-transparent text-slate-600 hover:bg-slate-100 active:bg-slate-200 ' +
    'dark:text-slate-300 dark:hover:bg-slate-800',
  outline:
    'bg-transparent border border-slate-300 text-slate-700 ' +
    'hover:bg-slate-50 active:bg-slate-100 ' +
    'dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800',
}

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: 'h-8  px-3 text-xs  gap-1.5 rounded-xl',
  md: 'h-11 px-5 text-sm  gap-2   rounded-2xl',
  lg: 'h-13 px-6 text-base gap-2  rounded-2xl',
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Button — the primary interactive element.
 *
 * Features:
 *  - 5 variants: primary, secondary, danger, ghost, outline
 *  - 3 sizes: sm, md, lg
 *  - Loading spinner with disabled state
 *  - Left/right icon slots
 *  - Full-width mode
 *  - Forwards ref for form integration
 *  - 60fps touch feedback via active:scale-95
 *
 * @example
 * <Button variant="primary" leftIcon={<MdAdd />} onClick={handleAdd}>
 *   Add Customer
 * </Button>
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant   = 'primary',
      size      = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      disabled,
      className = '',
      children,
      ...rest
    },
    ref
  ) => {
    const isDisabled = disabled || isLoading

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        className={[
          // Base
          'inline-flex items-center justify-center font-medium',
          'select-none outline-none',
          'transition-all duration-150',
          // Touch feedback
          'active:scale-95',
          // Focus ring for accessibility
          'focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
          // Disabled state
          'disabled:opacity-50 disabled:pointer-events-none',
          // Variant + size
          VARIANT_STYLES[variant],
          SIZE_STYLES[size],
          // Full width
          fullWidth ? 'w-full' : '',
          className,
        ].join(' ')}
        {...rest}
      >
        {/* Loading spinner */}
        {isLoading && (
          <span
            className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"
            aria-hidden="true"
          />
        )}

        {/* Left icon (hidden during loading) */}
        {!isLoading && leftIcon && (
          <span className="shrink-0 flex items-center">{leftIcon}</span>
        )}

        {/* Label */}
        {children && <span>{children}</span>}

        {/* Right icon */}
        {!isLoading && rightIcon && (
          <span className="shrink-0 flex items-center">{rightIcon}</span>
        )}
      </button>
    )
  }
)

Button.displayName = 'Button'
