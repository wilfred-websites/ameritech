import { useState } from 'react'
import type { Messages } from '../i18n/messages'

export function Faq({ copy }: { copy: Messages }) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="section faq-section" id="faq">
      <div className="wrap narrow">
        <p className="eyebrow">{copy.faqEyebrow}</p>
        <h2>{copy.faqTitle}</h2>
        <div className="faq-list">
          {copy.faqs.map((item, index) => {
            const expanded = open === index
            const panelId = `faq-panel-${index}`
            const buttonId = `faq-button-${index}`
            return (
              <div className="faq-item" key={item.q}>
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setOpen(expanded ? null : index)}
                  >
                    <span>{item.q}</span>
                    <span aria-hidden="true">{expanded ? '–' : '+'}</span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!expanded}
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
