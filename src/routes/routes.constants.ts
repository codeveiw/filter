/**
 * Centralized route path constants.
 *
 * Rules:
 *  1. Never hard-code paths in components — always import from here.
 *  2. Helper functions build dynamic segments safely.
 *  3. Keep param names (:id) consistent with what AppRouter declares.
 */

export const ROUTES = {
  // ── Bottom-nav tabs ────────────────────────────────────────────────────
  DASHBOARD:  '/',
  CUSTOMERS:  '/customers',
  TEMPLATES:  '/templates',
  SETTINGS:   '/settings',
  NOTIFICATIONS: '/notifications',

  // ── Customer sub-routes ────────────────────────────────────────────────
  CUSTOMER_ADD:    '/customers/add',
  CUSTOMER_DETAIL: '/customers/:id',
  CUSTOMER_EDIT:   '/customers/:id/edit',
  CUSTOMER_TABLE: '/customers/table',

  // ── Template sub-routes ────────────────────────────────────────────────
  TEMPLATE_ADD:    '/templates/add',
  TEMPLATE_EDIT:   '/templates/:id/edit',

  // ── Dynamic route builders ─────────────────────────────────────────────
  customerDetail: (id: string): string => `/customers/${id}`,
  customerEdit:   (id: string): string => `/customers/${id}/edit`,
  templateEdit:   (id: string): string => `/templates/${id}/edit`,
} as const
