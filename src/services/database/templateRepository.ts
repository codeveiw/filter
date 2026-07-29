import { v4 as uuidv4 } from 'uuid'
import type { MaintenanceTemplate, TemplateItem, TemplateFormValues } from '@/types/template.types'
import { STORAGE_KEYS } from '@/constants/app.constants'

// ─── Default Templates ───────────────────────────────────────────────────────────

function getDefaultTemplates(): MaintenanceTemplate[] {
  const now = new Date().toISOString()

  // 5-Stage Filter Template
  const fiveStageFilter: MaintenanceTemplate = {
    id: 'default-5-stage',
    name: 'فلتر 5 مراحل',
    description: 'فلتر مياه منزلي 5 مراحل',
    category: 'water_filter',
    defaultMaintenanceInterval: 6,
    items: [
      {
        id: uuidv4(),
        label: 'المرحلة 1 - فلتر الطين (PP)',
        order: 1,
        replacementIntervalMonths: 3,
      },
      {
        id: uuidv4(),
        label: 'المرحلة 2 - فلتر الكربون (CTO)',
        order: 2,
        replacementIntervalMonths: 6,
      },
      {
        id: uuidv4(),
        label: 'المرحلة 3 - فلتر الكربون (GAC)',
        order: 3,
        replacementIntervalMonths: 6,
      },
      {
        id: uuidv4(),
        label: 'المرحلة 4 - غشاء التناضح العكسي (RO)',
        order: 4,
        replacementIntervalMonths: 12,
      },
      {
        id: uuidv4(),
        label: 'المرحلة 5 - فلتر ما بعد الكربون (T33)',
        order: 5,
        replacementIntervalMonths: 12,
      },
    ],
    createdAt: now,
    updatedAt: now,
  }

  // 7-Stage Filter Template
  const sevenStageFilter: MaintenanceTemplate = {
    id: 'default-7-stage',
    name: 'فلتر 7 مراحل',
    description: 'فلتر مياه منزلي 7 مراحل مع UV',
    category: 'water_filter',
    defaultMaintenanceInterval: 6,
    items: [
      {
        id: uuidv4(),
        label: 'المرحلة 1 - فلتر الطين (PP)',
        order: 1,
        replacementIntervalMonths: 3,
      },
      {
        id: uuidv4(),
        label: 'المرحلة 2 - فلتر الكربون (CTO)',
        order: 2,
        replacementIntervalMonths: 6,
      },
      {
        id: uuidv4(),
        label: 'المرحلة 3 - فلتر الكربون (GAC)',
        order: 3,
        replacementIntervalMonths: 6,
      },
      {
        id: uuidv4(),
        label: 'المرحلة 4 - غشاء التناضح العكسي (RO)',
        order: 4,
        replacementIntervalMonths: 12,
      },
      {
        id: uuidv4(),
        label: 'المرحلة 5 - فلتر ما بعد الكربون (T33)',
        order: 5,
        replacementIntervalMonths: 12,
      },
      {
        id: uuidv4(),
        label: 'المرحلة 6 - فلتر المعادن (Alkaline)',
        order: 6,
        replacementIntervalMonths: 12,
      },
      {
        id: uuidv4(),
        label: 'المرحلة 7 - تعقيم UV',
        order: 7,
        replacementIntervalMonths: 12,
      },
    ],
    createdAt: now,
    updatedAt: now,
  }

  return [fiveStageFilter, sevenStageFilter]
}

function ensureDefaultTemplates(): void {
  const existing = readAll()
  const defaults = getDefaultTemplates()
  
  // Always add defaults if they don't exist
  const defaultIds = defaults.map(t => t.id)
  const hasDefaults = existing.some(t => defaultIds.includes(t.id))
  
  if (!hasDefaults) {
    writeAll([...defaults, ...existing])
  }
}

// Function to force reset default templates (for debugging)
export function resetDefaultTemplates(): void {
  const existing = readAll()
  const defaults = getDefaultTemplates()
  const nonDefaults = existing.filter(t => !t.id.startsWith('default-'))
  writeAll([...defaults, ...nonDefaults])
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function readAll(): MaintenanceTemplate[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TEMPLATES)
    return raw ? (JSON.parse(raw) as MaintenanceTemplate[]) : []
  } catch {
    return []
  }
}

function writeAll(templates: MaintenanceTemplate[]): void {
  localStorage.setItem(STORAGE_KEYS.TEMPLATES, JSON.stringify(templates))
}

function buildItems(rawItems: TemplateFormValues['items']): TemplateItem[] {
  return rawItems.map((item, index) => ({
    id:      item.id ?? uuidv4(),
    label:   item.label.trim(),
    order:   item.order ?? index,
    replacementIntervalMonths: item.replacementIntervalMonths,
    defaultCost: item.defaultCost,
    defaultPrice: item.defaultPrice,
    defaultNotes: item.defaultNotes,
    color: item.color,
    icon: item.icon,
    estimatedTime: item.estimatedTime,
  }))
}

// ─── Repository ───────────────────────────────────────────────────────────────

export const templateRepository = {

  getAll(): MaintenanceTemplate[] {
    ensureDefaultTemplates()
    return readAll()
  },

  getById(id: string): MaintenanceTemplate | null {
    return readAll().find((t) => t.id === id) ?? null
  },

  create(values: TemplateFormValues): MaintenanceTemplate {
    const now = new Date().toISOString()
    const template: MaintenanceTemplate = {
      id:          uuidv4(),
      name:        values.name.trim(),
      description: values.description?.trim(),
      category:    values.category,
      defaultMaintenanceInterval: values.defaultMaintenanceInterval,
      items:       buildItems(values.items),
      createdAt:   now,
      updatedAt:   now,
    }
    const all = readAll()
    writeAll([...all, template])
    return template
  },

  update(id: string, values: TemplateFormValues): MaintenanceTemplate | null {
    const all   = readAll()
    const index = all.findIndex((t) => t.id === id)
    if (index === -1) return null

    const updated: MaintenanceTemplate = {
      ...all[index]!,
      name:        values.name.trim(),
      description: values.description?.trim(),
      category:    values.category,
      defaultMaintenanceInterval: values.defaultMaintenanceInterval,
      items:       buildItems(values.items),
      updatedAt:   new Date().toISOString(),
    }
    all[index] = updated
    writeAll(all)
    return updated
  },

  delete(id: string): boolean {
    const all      = readAll()
    const filtered = all.filter((t) => t.id !== id)
    if (filtered.length === all.length) return false
    writeAll(filtered)
    return true
  },

  /** Creates a deep copy with a new ID and "(Copy)" appended to the name */
  duplicate(id: string): MaintenanceTemplate | null {
    const source = this.getById(id)
    if (!source) return null
    const now = new Date().toISOString()
    const copy: MaintenanceTemplate = {
      ...source,
      id:        uuidv4(),
      name:      `${source.name} (Copy)`,
      items:     source.items.map((item) => ({ ...item, id: uuidv4() })),
      createdAt: now,
      updatedAt: now,
    }
    const all = readAll()
    writeAll([...all, copy])
    return copy
  },

  resetDefaults(): void {
    resetDefaultTemplates()
  },
}
