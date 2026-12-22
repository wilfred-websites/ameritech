import { useId, useState, type FormEvent } from 'react'
import { canSendWhatsApp, whatsappHref } from '../config/contact'
import { PORTS, type PortId } from '../data/ports'
import type { Lang, Messages } from '../i18n/messages'
import { buildPreviewMessage } from '../lib/preview'
import {
  validateRequest,
  type FieldErrors,
  type RequestDraft,
  type VehicleType,
} from '../lib/validate'

const VEHICLE_TYPES: VehicleType[] = ['sedan', 'suv', 'pickup', 'van']
const FIELD_ORDER = [
  'makeModel',
  'years',
  'budget',
  'name',
  'whatsapp',
] as const

type RequestFormProps = {
  copy: Messages
  lang: Lang
  portId: PortId
  vehicleType: VehicleType
  showWhatsAppHint: boolean
  onPortChange: (id: PortId) => void
  onVehicleChange: (type: VehicleType) => void
}

type LocalDraft = Omit<RequestDraft, 'portId' | 'vehicleType'>

const emptyDraft = (): LocalDraft => ({
  makeModel: '',
  years: '',
  budget: '',
  name: '',
  whatsapp: '',
  notes: '',
})

export function RequestForm({
  copy,
  lang,
  portId,
  vehicleType,
  showWhatsAppHint,
  onPortChange,
  onVehicleChange,
}: RequestFormProps) {
  const formId = useId()
  const [draft, setDraft] = useState<LocalDraft>(emptyDraft)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [previewOpen, setPreviewOpen] = useState(false)
  const [previewText, setPreviewText] = useState('')
  const [previewDirty, setPreviewDirty] = useState(false)

  const currentDraft: RequestDraft = { ...draft, portId, vehicleType }
  const generatedPreview = buildPreviewMessage(currentDraft, copy, lang)
  const visiblePreview = previewDirty ? previewText : generatedPreview
  const liveReady = canSendWhatsApp()

  function update<K extends keyof LocalDraft>(key: K, value: LocalDraft[K]) {
    setDraft((current) => ({ ...current, [key]: value }))
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateRequest(currentDraft, copy.errors)
    setErrors(nextErrors)
    const firstKey = FIELD_ORDER.find((key) => nextErrors[key])

    if (firstKey) {
      setPreviewOpen(false)
      requestAnimationFrame(() => {
        document.getElementById(`${formId}-${firstKey}`)?.focus()
      })
      return
    }

    setPreviewText(generatedPreview)
    setPreviewDirty(false)
    setPreviewOpen(true)
  }

  function sendOnWhatsApp() {
    if (!liveReady) return
    const href = whatsappHref(visiblePreview)
    if (!href) return
    window.open(href, '_blank', 'noopener,noreferrer')
  }

  if (previewOpen) {
    return (
      <div className="panel request-panel preview-panel">
        <h3>{copy.previewTitle}</h3>
        <p>{copy.previewLead}</p>
        {!liveReady ? (
          <div className="notice" role="status">
            <strong>{copy.sendingDisabled}</strong>
            <p>{copy.sendingDisabledDetail}</p>
          </div>
        ) : null}
        <label className="field preview-message">
          <span>{copy.previewLabel}</span>
          <textarea
            rows={9}
            value={visiblePreview}
            onChange={(event) => {
              setPreviewText(event.target.value)
              setPreviewDirty(true)
            }}
          />
        </label>
        <div className="preview-actions">
          <button
            type="button"
            className="btn btn-whatsapp"
            onClick={sendOnWhatsApp}
            disabled={!liveReady}
          >
            {copy.sendWhatsApp}
          </button>
          <button
            type="button"
            className="btn btn-navy"
            onClick={() => {
              setPreviewOpen(false)
              setPreviewDirty(false)
            }}
          >
            {copy.editRequest}
          </button>
        </div>
      </div>
    )
  }

  return (
    <form className="panel request-panel" onSubmit={onSubmit} noValidate>
      {showWhatsAppHint && !liveReady ? (
        <div className="notice" role="status">
          <strong>{copy.sendingDisabled}</strong>
          <p>{copy.sendingDisabledDetail}</p>
        </div>
      ) : null}
      <fieldset className="field">
        <legend>{copy.formVehicle}</legend>
        <div className="chip-row" role="radiogroup" aria-label={copy.formVehicle}>
          {VEHICLE_TYPES.map((type) => (
            <label key={type} className={vehicleType === type ? 'chip is-active' : 'chip'}>
              <input
                type="radio"
                name={`${formId}-vehicle`}
                value={type}
                checked={vehicleType === type}
                onChange={() => onVehicleChange(type)}
              />
              {copy.vehicleTypes[type]}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="field-grid">
        <label className="field">
          <span>{copy.formMake}</span>
          <input
            id={`${formId}-makeModel`}
            value={draft.makeModel}
            placeholder={copy.formMakePh}
            autoComplete="off"
            aria-invalid={Boolean(errors.makeModel)}
            onChange={(event) => update('makeModel', event.target.value)}
          />
          {errors.makeModel ? <p className="field-error">{errors.makeModel}</p> : null}
        </label>
        <label className="field">
          <span>{copy.formYears}</span>
          <input
            id={`${formId}-years`}
            value={draft.years}
            placeholder={copy.formYearsPh}
            aria-invalid={Boolean(errors.years)}
            onChange={(event) => update('years', event.target.value)}
          />
          {errors.years ? <p className="field-error">{errors.years}</p> : null}
        </label>
        <label className="field">
          <span>{copy.formBudget}</span>
          <input
            id={`${formId}-budget`}
            inputMode="decimal"
            value={draft.budget}
            placeholder={copy.formBudgetPh}
            aria-invalid={Boolean(errors.budget)}
            onChange={(event) => update('budget', event.target.value)}
          />
          {errors.budget ? <p className="field-error">{errors.budget}</p> : null}
        </label>
        <label className="field">
          <span>{copy.formPort}</span>
          <select
            id={`${formId}-port`}
            value={portId}
            onChange={(event) => onPortChange(event.target.value as PortId)}
          >
            {PORTS.map((port) => (
              <option key={port.id} value={port.id}>
                {copy.ports[port.id]}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>{copy.formName}</span>
          <input
            id={`${formId}-name`}
            value={draft.name}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            onChange={(event) => update('name', event.target.value)}
          />
          {errors.name ? <p className="field-error">{errors.name}</p> : null}
        </label>
        <label className="field">
          <span>{copy.formWhatsApp}</span>
          <input
            id={`${formId}-whatsapp`}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={draft.whatsapp}
            placeholder={copy.formWhatsAppPh}
            aria-invalid={Boolean(errors.whatsapp)}
            onChange={(event) => update('whatsapp', event.target.value)}
          />
          {errors.whatsapp ? <p className="field-error">{errors.whatsapp}</p> : null}
        </label>
      </div>

      <label className="field">
        <span>{copy.formNotes}</span>
        <textarea
          rows={3}
          value={draft.notes}
          placeholder={copy.formNotesPh}
          onChange={(event) => update('notes', event.target.value)}
        />
      </label>

      {Object.keys(errors).length > 0 ? (
        <p className="form-summary" role="alert">
          {copy.formErrorSummary}
        </p>
      ) : null}

      <button type="submit" className="btn btn-amber btn-block">
        {copy.formReview}
      </button>
      <p className="form-hint">{copy.formHint}</p>
    </form>
  )
}
