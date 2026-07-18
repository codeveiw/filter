import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from 'react'
import type { MaintenanceTemplate, TemplateFormValues } from '@/types/template.types'
import { templateRepository } from '@/services/database/templateRepository'

// ─── Context shape ────────────────────────────────────────────────────────────

interface TemplateContextValue {
  templates:  MaintenanceTemplate[]
  isLoading:  boolean

  addTemplate:       (values: TemplateFormValues) => MaintenanceTemplate
  updateTemplate:    (id: string, values: TemplateFormValues) => MaintenanceTemplate | null
  deleteTemplate:    (id: string) => boolean
  duplicateTemplate: (id: string) => MaintenanceTemplate | null
  getTemplateById:   (id: string) => MaintenanceTemplate | undefined
}

// ─── Context ─────────────────────────────────────────────────────────────────

const TemplateContext = createContext<TemplateContextValue | null>(null)

// ─── Provider ─────────────────────────────────────────────────────────────────

export function TemplateProvider({ children }: { children: ReactNode }) {
  const [templates, setTemplates] = useState<MaintenanceTemplate[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    templateRepository.seed()
    setTemplates(templateRepository.getAll())
    setIsLoading(false)
  }, [])

  const refresh = () => setTemplates(templateRepository.getAll())

  const addTemplate = useCallback((values: TemplateFormValues): MaintenanceTemplate => {
    const created = templateRepository.create(values)
    refresh()
    return created
  }, [])

  const updateTemplate = useCallback(
    (id: string, values: TemplateFormValues): MaintenanceTemplate | null => {
      const updated = templateRepository.update(id, values)
      if (updated) refresh()
      return updated
    },
    []
  )

  const deleteTemplate = useCallback((id: string): boolean => {
    const result = templateRepository.delete(id)
    if (result) refresh()
    return result
  }, [])

  const duplicateTemplate = useCallback((id: string): MaintenanceTemplate | null => {
    const copy = templateRepository.duplicate(id)
    if (copy) refresh()
    return copy
  }, [])

  const getTemplateById = useCallback(
    (id: string) => templates.find((t) => t.id === id),
    [templates]
  )

  return (
    <TemplateContext.Provider
      value={{
        templates,
        isLoading,
        addTemplate,
        updateTemplate,
        deleteTemplate,
        duplicateTemplate,
        getTemplateById,
      }}
    >
      {children}
    </TemplateContext.Provider>
  )
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useTemplates(): TemplateContextValue {
  const ctx = useContext(TemplateContext)
  if (!ctx) {
    throw new Error('useTemplates must be used within a TemplateProvider')
  }
  return ctx
}
