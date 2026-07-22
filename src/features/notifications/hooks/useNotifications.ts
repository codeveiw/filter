import { useState, useEffect } from 'react'
import { customerRepository } from '@/services/database/customerRepository'
import type { Customer } from '@/types/customer.types'
export interface NotificationsState {
  dueToday: Customer[]
  overdue: Customer[]
  upcoming: Customer[]
  totalCount: number
}

export function useNotifications() {
  const [state, setState] = useState<NotificationsState>({
    dueToday: [],
    overdue: [],
    upcoming: [],
    totalCount: 0,
  })

  const loadNotifications = () => {
    const customers = customerRepository.getAll()

    const overdue: Customer[] = []
    const dueToday: Customer[] = []
    const upcoming: Customer[] = []

    customers.forEach((c) => {
      // We rely on the status derived from customerRepository
      if (c.status === 'overdue') overdue.push(c)
      else if (c.status === 'due_today') dueToday.push(c)
      else if (c.status === 'upcoming') upcoming.push(c)
    })

    // Sort by nextMaintenanceDate ascending
    const sortByDate = (a: Customer, b: Customer) => 
      new Date(a.nextMaintenanceDate).getTime() - new Date(b.nextMaintenanceDate).getTime()

    overdue.sort(sortByDate)
    dueToday.sort(sortByDate)
    upcoming.sort(sortByDate)

    setState({
      dueToday,
      overdue,
      upcoming,
      totalCount: overdue.length + dueToday.length + upcoming.length,
    })
  }

  // Poll for changes every 30s or on mount/focus
  useEffect(() => {
    loadNotifications()
    const interval = setInterval(loadNotifications, 30000)
    
    const onFocus = () => loadNotifications()
    window.addEventListener('focus', onFocus)
    
    return () => {
      clearInterval(interval)
      window.removeEventListener('focus', onFocus)
    }
  }, [])

  return { ...state, refreshNotifications: loadNotifications }
}
