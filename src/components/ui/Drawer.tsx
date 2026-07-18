import { useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { MdClose } from 'react-icons/md'

// ─── Types ────────────────────────────────────────────────────────────────────

interface DrawerProps {
  isOpen:      boolean
  onClose:     () => void
  title?:      string
  children:    ReactNode
  /** Show drag handle indicator at top */
  showHandle?: boolean
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Drawer — bottom sheet drawer for secondary actions and filters.
 *
 * Slides up from the bottom of the screen — the standard Android
 * pattern for contextual options (filters, pickers, confirmations).
 *
 * Features:
 *  - Portal rendered to document.body
 *  - Drag handle indicator
 *  - Backdrop tap to dismiss
 *  - Body scroll lock
 *  - slide-up animation
 *
 * @example
 * <Drawer isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} title="Filter Customers">
 *   <CustomerFilters />
 * </Drawer>
 */
export function Drawer({
  isOpen,
  onClose,
  title,
  children,
  showHandle = true,
}: DrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  if (!isOpen) return null

  return createPortal(
    <div className="fixed inset-0 z-50 flex flex-col justify-end">

      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Sheet */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="
          relative z-10
          bg-white dark:bg-slate-800
          rounded-t-3xl
          shadow-float
          animate-slide-up
          max-h-[85vh]
          flex flex-col
          overflow-hidden
        "
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        {/* Drag handle */}
        {showHandle && (
          <div className="flex justify-center pt-3 pb-1">
            <div className="w-10 h-1 rounded-full bg-slate-200 dark:bg-slate-700" />
          </div>
        )}

        {/* Header */}
        {title && (
          <div className="flex items-center justify-between px-5 py-3 border-b border-slate-100 dark:border-slate-700">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              {title}
            </h2>
            <button
              onClick={onClose}
              aria-label="Close drawer"
              className="
                w-8 h-8 rounded-xl flex items-center justify-center
                text-slate-400 hover:text-slate-600
                dark:text-slate-500 dark:hover:text-slate-300
                hover:bg-slate-100 dark:hover:bg-slate-700
                transition-colors duration-150 active:scale-90
              "
            >
              <MdClose className="text-xl" />
            </button>
          </div>
        )}

        {/* Scrollable content */}
        <div className="overflow-y-auto flex-1 px-5 py-4">
          {children}
        </div>
      </div>
    </div>,
    document.body
  )
}
