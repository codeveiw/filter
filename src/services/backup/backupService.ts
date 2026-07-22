import { STORAGE_KEYS } from '@/constants/app.constants'
import { customerRepository } from '@/services/database/customerRepository'
import { templateRepository } from '@/services/database/templateRepository'
import { maintenanceRepository } from '@/services/database/maintenanceRepository'

export interface BackupData {
  version: string
  backupDate: string
  metadata: {
    customerCount: number
    templateCount: number
    maintenanceRecordCount: number
  }
  data: {
    customers: any[]
    templates: any[]
    maintenanceRecords: any[]
    settings: any
  }
}

export const backupService = {
  /**
   * Create a complete backup of all application data
   */
  createBackup(): BackupData {
    const now = new Date()
    
    const backup: BackupData = {
      version: '1.0.0',
      backupDate: now.toISOString(),
      metadata: {
        customerCount: customerRepository.getAll().length,
        templateCount: templateRepository.getAll().length,
        maintenanceRecordCount: maintenanceRepository.getAll().length,
      },
      data: {
        customers: customerRepository.getAll(),
        templates: templateRepository.getAll(),
        maintenanceRecords: maintenanceRepository.getAll(),
        settings: this.getSettings(),
      },
    }
    
    return backup
  },

  /**
   * Get application settings from localStorage
   */
  getSettings(): any {
    try {
      const settings = localStorage.getItem(STORAGE_KEYS.SETTINGS)
      return settings ? JSON.parse(settings) : {}
    } catch {
      return {}
    }
  },

  /**
   * Export backup as JSON file download
   */
  async exportBackup(): Promise<void> {
    const backup = this.createBackup()
    const fileName = `FilterPro_Backup_${new Date().toISOString().split('T')[0]}.json`
    
    const jsonString = JSON.stringify(backup, null, 2)
    const blob = new Blob([jsonString], { type: 'application/json' })
    
    // Use standard web download (works in both web and Capacitor)
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  },

  /**
   * Validate backup file structure
   */
  validateBackup(backup: any): { valid: boolean; error?: string } {
    if (!backup || typeof backup !== 'object') {
      return { valid: false, error: 'Invalid backup file' }
    }
    
    if (!backup.version || !backup.backupDate || !backup.data) {
      return { valid: false, error: 'Backup file is corrupted or incomplete' }
    }
    
    if (!Array.isArray(backup.data.customers) || 
        !Array.isArray(backup.data.templates) || 
        !Array.isArray(backup.data.maintenanceRecords)) {
      return { valid: false, error: 'Backup data structure is invalid' }
    }
    
    return { valid: true }
  },

  /**
   * Restore backup data
   */
  async restoreBackup(backup: BackupData): Promise<void> {
    // Clear existing data
    localStorage.removeItem(STORAGE_KEYS.CUSTOMERS)
    localStorage.removeItem(STORAGE_KEYS.TEMPLATES)
    localStorage.removeItem(STORAGE_KEYS.MAINTENANCE_RECORDS)
    
    // Restore settings
    if (backup.data.settings) {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(backup.data.settings))
    }
    
    // Restore customers
    backup.data.customers.forEach((customer) => {
      customerRepository.create(customer)
    })
    
    // Restore templates
    backup.data.templates.forEach((template) => {
      templateRepository.create(template)
    })
    
    // Restore maintenance records
    backup.data.maintenanceRecords.forEach((record) => {
      maintenanceRepository.create(record)
    })
    
    // Trigger page reload to refresh all contexts
    setTimeout(() => {
      window.location.reload()
    }, 500)
  },

  /**
   * Import backup from file
   */
  async importBackup(file: File): Promise<BackupData> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      
      reader.onload = (event) => {
        try {
          const backup = JSON.parse(event.target?.result as string)
          const validation = this.validateBackup(backup)
          
          if (!validation.valid) {
            reject(new Error(validation.error))
            return
          }
          
          resolve(backup as BackupData)
        } catch (error) {
          reject(new Error('Failed to parse backup file'))
        }
      }
      
      reader.onerror = () => {
        reject(new Error('Failed to read backup file'))
      }
      
      reader.readAsText(file)
    })
  },
}
