import type { ID, ISODateString } from './common.types';

/**
 * A single item in a maintenance checklist
 */
export interface MaintenanceItem {
  id: ID;
  label: string;
  checked: boolean;
  order: number;
}

/**
 * A reusable maintenance template created by the shop owner
 */
export interface MaintenanceTemplate {
  id: ID;
  name: string;
  description?: string;
  items: MaintenanceItem[];
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

/**
 * Form values for creating/editing a template
 */
export interface TemplateFormValues {
  name: string;
  description?: string;
  items: Array<{
    id?: string;
    label: string;
    order: number;
  }>;
}
