import type { ID, ISODateString, ServiceCategory, MaintenanceInterval, CustomerStatus } from './common.types';
import type { MaintenanceTemplate } from './template.types';

/**
 * Core Customer entity stored in the database
 */
export interface Customer {
  id: ID;
  name: string;
  phone: string;
  address: string;
  serviceCategory: ServiceCategory;
  customCategory?: string;       // Used when serviceCategory === 'custom'
  installationDate: ISODateString;
  maintenanceInterval: MaintenanceInterval;
  nextMaintenanceDate: ISODateString;
  templateId?: ID;
  templateName?: string;
  templateCategory?: ServiceCategory;
  templateSnapshot?: MaintenanceTemplate;
  maintenancePrice?: number;
  paidAmount?: number;
  remainingAmount?: number;
  notes?: string;
  status: CustomerStatus;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

/**
 * Form input shape (before transformation to Customer entity)
 */
export interface CustomerFormValues {
  name: string;
  phone: string;
  address: string;
  serviceCategory: ServiceCategory;
  templateId?: string;
  customCategory?: string;
  installationDate?: string;
  maintenanceInterval: number;
  maintenancePrice?: number;
  paidAmount?: number;
  remainingAmount?: number;
  notes?: string;
  customItems?: Array<{
    id: string;
    label: string;
    enabled: boolean;
    nextReplacementDate?: string;
  }>;
}

/**
 * Filter options for the customer list
 */
export interface CustomerFilters {
  search: string;
  status: CustomerStatus | 'all';
  sortBy: 'nextMaintenanceDate' | 'name' | 'createdAt';
  sortDirection: 'asc' | 'desc';
}

/**
 * Statistics displayed on the dashboard
 */
export interface CustomerStats {
  total: number;
  maintenanceToday: number;
  upcomingIn7Days: number;
  overdue: number;
}
