import type { PortId } from '../data/ports'
import type { Lang, Messages } from '../i18n/messages'
import { formatUsd, parseBudget } from './format'
import type { RequestDraft, VehicleType } from './validate'

export function buildPreviewMessage(
  draft: RequestDraft,
  copy: Messages,
  lang: Lang,
): string {
  const vehicle = draft.vehicleType
    ? copy.vehicleTypes[draft.vehicleType as VehicleType]
    : ''
  const budget = parseBudget(draft.budget)
  const portName =
    draft.portId && draft.portId in copy.ports
      ? copy.ports[draft.portId as PortId]
      : ''

  const lines = [
    `${copy.previewGreeting} ${draft.name.trim()}.`,
    `${copy.previewVehicle}: ${vehicle} — ${draft.makeModel.trim()}`,
    `${copy.previewYears}: ${draft.years.trim()}`,
    `${copy.previewBudget}: ${budget === null ? draft.budget.trim() : formatUsd(budget, lang)}`,
    `${copy.previewPort}: ${portName}`,
    `${copy.previewWhatsApp}: ${draft.whatsapp.trim()}`,
  ]

  if (draft.notes.trim()) {
    lines.push(`${copy.previewNotes}: ${draft.notes.trim()}`)
  }

  return lines.join('\n')
}
