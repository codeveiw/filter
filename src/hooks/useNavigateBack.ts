import { useNavigate, useLocation } from 'react-router'
import { ROUTES } from '@/routes/routes.constants'

/**
 * useNavigateBack — smart back navigation hook.
 *
 * On Android, pressing hardware back should behave like a browser:
 *  - If there's history to go back to → go(-1)
 *  - If the user deep-linked directly to a detail page → go to fallback
 *
 * @param fallback - Route to navigate to when there's no browser history.
 *                   Defaults to the customers list.
 *
 * @example
 * const goBack = useNavigateBack(ROUTES.CUSTOMERS)
 * <button onClick={goBack}>Back</button>
 */
export function useNavigateBack(fallback: string = ROUTES.CUSTOMERS) {
  const navigate  = useNavigate()
  const location  = useLocation()

  // React Router tracks the navigation stack via location.key.
  // 'default' key means this is the first entry — no history exists.
  const canGoBack = location.key !== 'default'

  const goBack = () => {
    if (canGoBack) {
      navigate(-1)
    } else {
      navigate(fallback, { replace: true })
    }
  }

  return goBack
}
