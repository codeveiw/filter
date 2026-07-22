import type { ID, ISODateString, ServiceCategory } from './common.types';

/**
 * A single item in a maintenance checklist
 */
export interface TemplateItem {
  id: ID
  label: string
  order: number
  replacementIntervalMonths?: number
  defaultCost?: number
  defaultPrice?: number
  defaultNotes?: string
  color?: string
  icon?: string
  estimatedTime?: string
  /** Tracking: date this item was last replaced */
  lastReplacedDate?: string
  /** Tracking: next due date for this item */
  nextReplacementDate?: string
}

/**
 * A reusable maintenance template created by the shop owner
 */
export interface MaintenanceTemplate {
  id: ID;
  name: string;
  description?: string;
  category: ServiceCategory;
  defaultMaintenanceInterval: number;
  items: TemplateItem[];
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

/**
 * Form values for creating/editing a template
 */
export interface TemplateFormValues {
  name: string;
  description?: string;
  category: ServiceCategory;
  defaultMaintenanceInterval: number;
  items: Array<{
    id?: string;
    label: string;
    order: number;
    replacementIntervalMonths?: number;
    defaultCost?: number;
    defaultPrice?: number;
    defaultNotes?: string;
    color?: string;
    icon?: string;
    estimatedTime?: string;
  }>;
}
