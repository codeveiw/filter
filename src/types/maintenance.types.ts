import type { ID, ISODateString } from './common.types';
import type { MaintenanceItem } from './template.types';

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
}

/**
 * Form values for completing a maintenance visit
 */
export interface MaintenanceCompleteFormValues {
  completedAt: string;
  notes?: string;
  items: MaintenanceItem[];
}
