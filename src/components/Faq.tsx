import { useState } from 'react'
import type { Messages } from '../i18n/messages'

export function Faq({ copy }: { copy: Messages }) {
  const [open, setOpen] = useState<number[]>([0])

  function toggle(index: number) {
    setOpen((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index],
    )
  }

  return (
    <section className="section faq-section" id="faq">
      <div className="wrap narrow">
        <p className="eyebrow">{copy.faqEyebrow}</p>
        <h2>{copy.faqTitle}</h2>
        <div className="faq-list">
          {copy.faqs.map((item, index) => {
            const expanded = open.includes(index)
            const panelId = `faq-panel-${index}`
            const buttonId = `faq-button-${index}`
            return (
              <div className={expanded ? 'faq-item is-open' : 'faq-item'} key={item.q}>
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => toggle(index)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-icon" aria-hidden="true">
                      {expanded ? '–' : '+'}
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  className="faq-panel"
                  role="region"
                  aria-labelledby={buttonId}
                >
                  <p>{item.a}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
