import { useNavigate } from 'react-router'
import { MdAdd } from 'react-icons/md'
import { ROUTES } from '@/routes/routes.constants'

/**
 * FloatingActionButton — the global "+ Add Customer" FAB.
 *
 * Fixed position above the bottom navigation bar.
 * The shadow-float class gives it elevation above other content.
 * The pulse-soft animation draws attention without being annoying.
 *
 * Positioned so it clears the BottomNav (h-nav = 4.5rem) plus safe area.
 */
export function FloatingActionButton() {
  const navigate = useNavigate()

  return (
    <button
      onClick={() => navigate(ROUTES.CUSTOMER_ADD)}
      aria-label="Add new customer"
      className="
        fixed right-5 z-40
        bottom-[calc(4.5rem+env(safe-area-inset-bottom)+1rem)]
        w-14 h-14
        bg-primary-600 hover:bg-primary-700
        text-white
        rounded-2xl
        shadow-float
        flex items-center justify-center
        active:scale-90
        transition-all duration-200
        animate-scale-in
      "
    >
      <MdAdd className="text-3xl" />
    </button>
  )
}
