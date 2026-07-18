import { v4 as uuidv4 } from 'uuid'
import type { MaintenanceTemplate, MaintenanceItem, TemplateFormValues } from '@/types/template.types'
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

function buildItems(rawItems: TemplateFormValues['items']): MaintenanceItem[] {
  return rawItems.map((item, index) => ({
    id:      item.id ?? uuidv4(),
    label:   item.label.trim(),
    checked: false,
    order:   item.order ?? index,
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
      items:     source.items.map((item) => ({ ...item, id: uuidv4(), checked: false })),
      createdAt: now,
      updatedAt: now,
    }
    const all = readAll()
    writeAll([...all, copy])
    return copy
  },

  /** Seed 3 default templates on first launch */
  seed(): void {
    if (readAll().length > 0) return
    const defaults: TemplateFormValues[] = [
      {
        name:        '5-Stage Water Filter',
        description: 'Standard 5-stage reverse osmosis filter system',
        items: [
          { label: 'PP Sediment Filter (Stage 1)', order: 0 },
          { label: 'Carbon Block Filter (Stage 2)', order: 1 },
          { label: 'RO Membrane (Stage 3)',         order: 2 },
          { label: 'Post Carbon Filter (Stage 4)',  order: 3 },
          { label: 'Alkaline Mineral Filter (Stage 5)', order: 4 },
        ],
      },
      {
        name:        '7-Stage Water Filter',
        description: 'Premium 7-stage reverse osmosis filter system',
        items: [
          { label: 'PP Sediment Filter (Stage 1)', order: 0 },
          { label: 'Carbon Block Filter (Stage 2)', order: 1 },
          { label: 'Carbon Block Filter (Stage 3)', order: 2 },
          { label: 'RO Membrane (Stage 4)',         order: 3 },
          { label: 'Post Carbon Filter (Stage 5)',  order: 4 },
          { label: 'Alkaline Filter (Stage 6)',     order: 5 },
          { label: 'UV Sterilizer (Stage 7)',       order: 6 },
        ],
      },
      {
        name:        'Air Conditioner Service',
        description: 'Full AC maintenance checklist',
        items: [
          { label: 'Clean Air Filters',         order: 0 },
          { label: 'Clean Indoor Coils',        order: 1 },
          { label: 'Clean Outdoor Unit',        order: 2 },
          { label: 'Check Refrigerant Level',   order: 3 },
          { label: 'Check Electrical Connections', order: 4 },
          { label: 'Test Thermostat',           order: 5 },
          { label: 'General Inspection Report', order: 6 },
        ],
      },
    ]
    defaults.forEach((d) => this.create(d))
  },
}
