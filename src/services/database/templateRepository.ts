import { v4 as uuidv4 } from 'uuid'
import type { MaintenanceTemplate, TemplateItem, TemplateFormValues } from '@/types/template.types'
import { STORAGE_KEYS } from '@/constants/app.constants'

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
}
