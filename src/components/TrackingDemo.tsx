import { useState, type FormEvent } from 'react'
import { SAMPLE_TRACKING_ID, type PortId } from '../data/ports'
import type { Messages } from '../i18n/messages'

type TrackingDemoProps = {
  copy: Messages
  portId: PortId
}

export function TrackingDemo({ copy, portId }: TrackingDemoProps) {
  const [query, setQuery] = useState(SAMPLE_TRACKING_ID)
  const [result, setResult] = useState<'sample' | 'unknown'>('sample')
  const currentIndex = 5
  const portName = copy.ports[portId].split(',')[0]

  function lookup(event?: FormEvent) {
    event?.preventDefault()
    const normalized = query.trim().toUpperCase()
    setResult(normalized === SAMPLE_TRACKING_ID ? 'sample' : 'unknown')
  }

  return (
    <div className="panel track-panel" id="track">
      <div className="track-heading">
        <h3>{copy.trackTitle}</h3>
        <span className="badge">{copy.trackBadge}</span>
      </div>
      <p>{copy.trackLead}</p>
      <form className="track-form" onSubmit={lookup}>
        <label className="field">
          <span>{copy.trackLabel}</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            autoComplete="off"
            spellCheck={false}
          />
        </label>
        <button type="submit" className="btn btn-navy">
          {copy.trackButton}
        </button>
      </form>
      <p className="form-hint">{copy.trackDemoNote}</p>
      {result === 'unknown' ? (
        <p className="unknown-track" role="status">
          {copy.trackUnknown}
        </p>
      ) : (
        <ol className="timeline">
          {copy.timeline.map((step, index) => {
            const state =
              index < currentIndex
                ? 'done'
                : index === currentIndex
                  ? 'current'
                  : 'upcoming'
            const title =
              index === 5 || index === 6 ? `${step.title} ${portName}` : step.title
            const statusLabel =
              state === 'done'
                ? copy.trackDone
                : state === 'current'
                  ? copy.trackCurrent
                  : copy.trackUpcoming
            return (
              <li key={step.title} className={`timeline-item is-${state}`}>
                <span className="timeline-dot" aria-hidden="true" />
                <div>
                  <strong>{title}</strong>
                  <span className="timeline-detail">{step.detail}</span>
                  <span className="sr-only">{statusLabel}</span>
                </div>
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )
}
