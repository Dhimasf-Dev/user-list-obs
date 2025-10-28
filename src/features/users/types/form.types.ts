import type { UserFormData } from './components.types'

export interface FieldConfig {
  key: keyof UserFormData
  label: string
  type?: string
  placeholder?: string
  inputProps?: Record<string, unknown>
  validation?: {
    required?: boolean
    pattern?: RegExp
    customMessage?: string
  }
}

