/**
 * Barrel export for all shared UI components.
 *
 * Usage:
 *   import { Button, Card, Badge, Modal } from '@/components/ui'
 *
 * Never import directly from the file path in feature code —
 * always use this barrel for maintainability.
 */

export { Button }         from './Button'
export { Input }          from './Input'
export { Textarea }       from './Textarea'
export { Select }         from './Select'
export type { SelectOption } from './Select'
export { DatePicker }     from './DatePicker'
export { Modal }          from './Modal'
export { Drawer }         from './Drawer'
export { Card }           from './Card'
export { Badge }          from './Badge'
export { Avatar }         from './Avatar'
export { SearchInput }    from './SearchInput'
export { EmptyState }     from './EmptyState'
export { LoadingSpinner } from './LoadingSpinner'
export { ErrorState }     from './ErrorState'
export { StatusBadge }    from './StatusBadge'
export { ConfirmDialog }  from './ConfirmDialog'
