import {
  useEffect,
  useRef,
  type ReactNode,
  type KeyboardEvent,
} from 'react'
import { createPortal } from 'react-dom'
import { MdClose } from 'react-icons/md'

// ─── Types ────────────────────────────────────────────────────────────────────

interface ModalProps {
  /** Controls visibility */
  isOpen:       boolean
  /** Called when user dismisses (backdrop click, Escape key, X button) */
  onClose:      () => void
  /** Modal heading */
  title?:       string
  /** Modal content */
  children:     ReactNode
  /** Footer buttons area */
  footer?:      ReactNode
  /** Prevent dismissal by clicking backdrop or Escape */
  persistent?:  boolean
  /** Max width class — defaults to max-w-sm (mobile-first) */
  maxWidth?:    string
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Modal — accessible dialog overlay with slide-up animation.
 *
 * Features:
 *  - Rendered in a portal (appended to document.body)
 *  - Backdrop click dismisses (unless persistent=true)
 *  - Escape key dismisses
 *  - Focus trap (auto-focuses modal on open)
 *  - Body scroll lock while open
 *  - Slide-up + fade animation
 *  - Dark mode support
 *
 * @example
 * <Modal
 *   isOpen={isDeleteOpen}
 *   onClose={() => setIsDeleteOpen(false)}
 *   title="Delete Customer"
 *   footer={<Button variant="danger" onClick={handleDelete}>Delete</Button>}
 * >
 *   Are you sure you want to delete this customer?
 * </Modal>
 */
export function Modal({
  isOpen,
  onClose,
  title,
  children,
  footer,
  persistent = false,
  maxWidth   = 'max-w-sm',
}: ModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)

  // ── Lock body scroll while open ────────────────────────────────────────
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      // Focus modal for keyboard navigation
      modalRef.current?.focus()
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  // ── Escape key handler ─────────────────────────────────────────────────
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape' && !persistent) onClose()
  }

  if (!isOpen) return null

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? 'modal-title' : undefined}
      onKeyDown={handleKeyDown}
    >
      {/* Backdrop */}
      <div
        className="
          absolute inset-0
          bg-black/40 dark:bg-black/60
          backdrop-blur-sm
          animate-fade-in
        "
        onClick={persistent ? undefined : onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        ref={modalRef}
        tabIndex={-1}
        className={[
          'relative z-10 w-full',
          maxWidth,
          'mx-4 mb-4 sm:mx-0 sm:mb-0',
          'bg-white dark:bg-slate-800',
          'rounded-3xl',
          'shadow-float',
          'outline-none',
          'animate-slide-up',
          'overflow-hidden',
        ].join(' ')}
      >
        {/* Header */}
        {title && (
          <div className="flex items-center justify-between px-5 pt-5 pb-3">
            <h2
              id="modal-title"
              className="text-base font-semibold text-slate-900 dark:text-white"
            >
              {title}
            </h2>
            {!persistent && (
              <button
                onClick={onClose}
                aria-label="Close modal"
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
            )}
          </div>
        )}

        {/* Body */}
        <div className="px-5 pb-3">
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="px-5 pb-5 pt-2 flex flex-col gap-2">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body
  )
}
