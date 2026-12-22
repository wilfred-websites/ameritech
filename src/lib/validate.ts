import { parseBudget } from './format'
import { isPortId, type PortId } from '../data/ports'

export type VehicleType = 'sedan' | 'suv' | 'pickup' | 'van'

export type RequestDraft = {
  vehicleType: VehicleType | ''
  makeModel: string
  years: string
  budget: string
  portId: PortId | ''
  name: string
  whatsapp: string
  notes: string
}

export type FieldKey = keyof RequestDraft

export type FieldErrors = Partial<Record<FieldKey, string>>

const YEAR_PATTERN = /^(19|20)\d{2}(?:\s*[-–—/]\s*(?:19|20)\d{2})?$/

export function digitsOnly(value: string): string {
  return value.replace(/\D/g, '')
}

export function isValidWhatsApp(value: string): boolean {
  const digits = digitsOnly(value)
  return digits.length >= 8 && digits.length <= 15
}

export function isValidYears(value: string): boolean {
  const trimmed = value.trim()
  if (!YEAR_PATTERN.test(trimmed)) return false
  const years = trimmed.match(/(?:19|20)\d{2}/g)?.map(Number) ?? []
  if (years.length === 0) return false
  if (years.some((year) => year < 1980 || year > 2027)) return false
  if (years.length === 2 && years[0] > years[1]) return false
  return true
}

export function validateRequest(
  draft: RequestDraft,
  messages: Record<Exclude<FieldKey, 'notes'>, string>,
): FieldErrors {
  const errors: FieldErrors = {}

  if (!draft.vehicleType) errors.vehicleType = messages.vehicleType
  if (draft.makeModel.trim().length < 2) errors.makeModel = messages.makeModel
  if (!isValidYears(draft.years)) errors.years = messages.years
  if (parseBudget(draft.budget) === null) errors.budget = messages.budget
  if (!draft.portId || !isPortId(draft.portId)) errors.portId = messages.portId
  if (draft.name.trim().length < 2) errors.name = messages.name
  if (!isValidWhatsApp(draft.whatsapp)) errors.whatsapp = messages.whatsapp

  return errors
}
