// ─── Types ────────────────────────────────────────────────────────────────────

type AvatarSize = 'sm' | 'md' | 'lg' | 'xl'

interface AvatarProps {
  /** Full name — initials are derived automatically */
  name:      string
  size?:     AvatarSize
  className?: string
}

// ─── Style maps ───────────────────────────────────────────────────────────────

const SIZE_STYLES: Record<AvatarSize, string> = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-xl',
}

/**
 * Generates a deterministic background color from a name string.
 * Same name always gets the same color — no flicker on re-render.
 */
function getAvatarColor(name: string): string {
  const COLORS = [
    'bg-blue-500',
    'bg-violet-500',
    'bg-emerald-500',
    'bg-amber-500',
    'bg-rose-500',
    'bg-cyan-500',
    'bg-indigo-500',
    'bg-teal-500',
  ]
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  return COLORS[Math.abs(hash) % COLORS.length] ?? COLORS[0]
}

/**
 * Extracts up to 2 initials from a name.
 * @example getInitials('Ahmed Mohamed') → 'AM'
 */
function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('')
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Avatar — initials-based user avatar.
 *
 * Generates a consistent color from the customer's name,
 * so the same customer always shows the same avatar color.
 *
 * @example
 * <Avatar name="Ahmed Mohamed" size="lg" />
 */
export function Avatar({ name, size = 'md', className = '' }: AvatarProps) {
  const initials = getInitials(name)
  const bgColor  = getAvatarColor(name)

  return (
    <div
      aria-label={name}
      className={[
        'rounded-2xl flex items-center justify-center',
        'font-semibold text-white',
        'shrink-0 select-none',
        bgColor,
        SIZE_STYLES[size],
        className,
      ].join(' ')}
    >
      {initials}
    </div>
  )
}
