import type { ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { MdArrowBack } from 'react-icons/md'

// ─── Types ───────────────────────────────────────────────────────────────────

interface TopHeaderProps {
  /** Page title shown in the center */
  title: string
  /** Show the back arrow button (default: false) */
  showBack?: boolean
  /** Override the default back navigation */
  onBack?: () => void
  /** Optional action element placed on the right side (icon button, text, etc.) */
  rightAction?: ReactNode
  /** Optional subtitle below the title */
  subtitle?: string
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * TopHeader — the mobile app-style page header.
 *
 * Variants:
 *  - Tab page header:    no back arrow, large title, optional right action
 *  - Detail page header: back arrow, centered title, optional right action
 *
 * The header is sticky so it stays visible while scrolling.
 * It respects the Android status bar safe area via padding-top.
 */
export function TopHeader({
  title,
  showBack = false,
  onBack,
  rightAction,
  subtitle,
}: TopHeaderProps) {
  const navigate = useNavigate()

  const handleBack = () => {
    if (onBack) {
      onBack()
    } else {
      navigate(-1)
    }
  }

  return (
    <header
      className="
        sticky top-0 z-40
        bg-white/90 dark:bg-slate-800/90
        backdrop-blur-md
        border-b border-slate-100 dark:border-slate-700
      "
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <div className="flex items-center justify-between h-14 px-4">

        {/* ── Left: Back button or spacer ── */}
        <div className="w-10 flex items-center">
          {showBack && (
            <button
              onClick={handleBack}
              aria-label="Go back"
              className="
                flex items-center justify-center
                w-9 h-9 rounded-xl
                text-slate-600 dark:text-slate-300
                hover:bg-slate-100 dark:hover:bg-slate-700
                active:scale-90 transition-all duration-150
              "
            >
              <MdArrowBack className="text-2xl rtl:rotate-180" />
            </button>
          )}
        </div>

        {/* ── Center: Title + Subtitle ── */}
        <div className="flex-1 text-center px-2">
          <h1
            className="
              text-base font-semibold leading-tight
              text-slate-900 dark:text-white
              truncate
            "
          >
            {title}
          </h1>
          {subtitle && (
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
              {subtitle}
            </p>
          )}
        </div>

        {/* ── Right: Optional action or spacer ── */}
        <div className="w-10 flex items-center justify-end">
          {rightAction ?? null}
        </div>

      </div>
    </header>
  )
}
