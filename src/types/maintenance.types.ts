import type { ID, ISODateString } from './common.types';
/**
 * A single item in a maintenance checklist
 */
export interface MaintenanceItem {
  id: ID;
  label: string;
  checked: boolean;
}

/**
 * A completed maintenance visit record
 */
export interface MaintenanceRecord {
  id: ID;
  customerId: ID;
  completedAt: ISODateString;
  nextMaintenanceDate: ISODateString;
  itemsSnapshot: MaintenanceItem[];  // Snapshot of items at time of completion
  notes?: string;
  technician?: string;
  amount?: number;
}

/**
 * Form values for completing a maintenance visit
 */
export interface MaintenanceCompleteFormValues {
  completedAt: string;
  notes?: string;
  items: MaintenanceItem[];
  amount?: number;
}
