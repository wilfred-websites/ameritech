import { useEffect, useMemo, useState } from 'react'
import { Faq } from './components/Faq'
import { Header } from './components/Header'
import { WhatsAppIcon } from './components/Icons'
import { RequestForm } from './components/RequestForm'
import { Reveal } from './components/Reveal'
import { RouteMap } from './components/RouteMap'
import { TrackingDemo } from './components/TrackingDemo'
import { canSendWhatsApp, whatsappHref } from './config/contact'
import {
  BALTIMORE,
  DEFAULT_PORT_ID,
  getPort,
  PORTS,
  type PortId,
} from './data/ports'
import {
  messages,
  readStoredLang,
  storeLang,
  type Lang,
} from './i18n/messages'
import { straightLineKm, straightLineNm } from './lib/distance'
import { formatNumber } from './lib/format'
import type { VehicleType } from './lib/validate'

const VEHICLE_CARDS: Exclude<VehicleType, 'van'>[] = ['sedan', 'suv', 'pickup']
const WHO_ACCENTS = ['amber', 'teal', 'green'] as const

function scrollToId(id: string) {
  const node = document.getElementById(id)
  if (!node) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const header = document.querySelector('.site-header')
  const offset = (header instanceof HTMLElement ? header.offsetHeight : 66) + 12
  const top = node.getBoundingClientRect().top + window.scrollY - offset
  window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => readStoredLang())
  const [portId, setPortId] = useState<PortId>(DEFAULT_PORT_ID)
  const [vehicleType, setVehicleType] = useState<VehicleType>('sedan')
  const [whatsappHint, setWhatsappHint] = useState(false)
  const [langSwap, setLangSwap] = useState(false)
  const copy = messages[lang]
  const port = getPort(portId)

  const distance = useMemo(() => {
    const km = straightLineKm(BALTIMORE.lat, BALTIMORE.lon, port.lat, port.lon)
    return {
      km: formatNumber(km, lang),
      nm: formatNumber(straightLineNm(km), lang),
    }
  }, [lang, port.lat, port.lon])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = copy.metaTitle
    storeLang(lang)
  }, [copy.metaTitle, lang])

  function changeLang(next: Lang) {
    if (next === lang) return
    setLang(next)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setLangSwap(true)
    window.setTimeout(() => setLangSwap(false), 320)
  }

  function requestVehicle(type: VehicleType) {
    setVehicleType(type)
    scrollToId('request')
    window.setTimeout(() => {
      document.getElementById('request-heading')?.focus({ preventScroll: true })
    }, 250)
  }

  function openWhatsAppOrRequest() {
    if (canSendWhatsApp()) {
      const greeting =
        lang === 'fr'
          ? 'Bonjour AmeriTech, je souhaite des informations sur une voiture.'
          : 'Hello AmeriTech, I would like information about a car.'
      const href = whatsappHref(greeting)
      if (href) {
        window.open(href, '_blank', 'noopener,noreferrer')
        return
      }
    }
    setWhatsappHint(true)
    scrollToId('request')
    window.setTimeout(() => {
      document.getElementById('request-heading')?.focus({ preventScroll: true })
    }, 250)
  }

  return (
    <>
      <a className="skip-link" href="#main">
        {copy.skip}
      </a>
      <Header copy={copy} lang={lang} onLangChange={changeLang} />
      <main id="main" className={langSwap ? 'is-lang-swap' : undefined}>
        <section className="hero" id="top">
          <div className="hero-photo" aria-hidden="true" />
          <div className="wrap">
            <div className="hero-copy">
              <p className="hero-kicker">
                <span className="kicker-dot" aria-hidden="true" />
                {copy.heroEyebrow}
              </p>
              <h1>
                {copy.heroTitle} <em>{copy.heroTitleAccent}</em>{' '}
                {copy.heroTitleRest}
              </h1>
              <p className="hero-lead">{copy.heroLead}</p>
              <div className="hero-actions">
                <a className="btn btn-amber" href="#request">
                  {copy.requestCar} →
                </a>
                <button
                  type="button"
                  className="btn btn-whatsapp"
                  onClick={openWhatsAppOrRequest}
                >
                  <WhatsAppIcon />
                  {copy.chatWhatsApp}
                </button>
              </div>
            </div>

            <div className="dest-panel" id="destination">
              <RouteMap copy={copy} portId={portId} onPortChange={setPortId} />
              <div className="dest-fields">
                <label className="dest-kicker" htmlFor="dest-port">
                  {copy.destEyebrow}
                </label>
                <select
                  id="dest-port"
                  value={portId}
                  onChange={(event) => setPortId(event.target.value as PortId)}
                >
                  {PORTS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {copy.ports[item.id]}
                    </option>
                  ))}
                </select>
                <dl className="dest-stats">
                  <div>
                    <dt>{copy.destFrom}</dt>
                    <dd>{copy.originName}</dd>
                  </div>
                  <div>
                    <dt>{copy.destTo}</dt>
                    <dd>{copy.ports[portId]}</dd>
                  </div>
                  <div>
                    <dt>{copy.destDistance}</dt>
                    <dd className="dest-distance">
                      ≈ {distance.nm} nm · {distance.km} km
                    </dd>
                  </div>
                </dl>
                <p className="fine-print">{copy.destDistanceNote}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section sand" id="how">
          <Reveal className="wrap">
            <p className="eyebrow">{copy.howEyebrow}</p>
            <h2>{copy.howTitle}</h2>
            <p className="section-lead">{copy.howLead}</p>
            <ol className="steps">
              {copy.steps.map((step, index) => (
                <li key={step.title}>
                  <span className="step-num">{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </section>

        <section className="section" id="cars">
          <Reveal className="wrap">
            <p className="eyebrow">{copy.carsEyebrow}</p>
            <h2>{copy.carsTitle}</h2>
            <p className="section-lead">{copy.carsLead}</p>
            <div className="vehicle-grid">
              {VEHICLE_CARDS.map((type) => (
                <button
                  key={type}
                  type="button"
                  className="vehicle-card"
                  onClick={() => requestVehicle(type)}
                >
                  <span className="vehicle-photo">
                    <img
                      src={`/photos/${type}.jpg`}
                      alt={copy.vehicles[type].alt}
                      width="1400"
                      height="933"
                    />
                  </span>
                  <span className="vehicle-body">
                    <h3>{copy.vehicles[type].title}</h3>
                    <p>{copy.vehicles[type].body}</p>
                    <span className="text-link">{copy.carsCta} →</span>
                  </span>
                </button>
              ))}
            </div>
          </Reveal>
        </section>

        <section className="section navy" id="papers">
          <Reveal className="wrap split">
            <div>
              <p className="eyebrow on-dark">{copy.papersEyebrow}</p>
              <h2>{copy.papersTitle}</h2>
              <p className="section-lead">{copy.papersLead}</p>
              <ul className="check-list">
                {copy.papersItems.map((item) => (
                  <li key={item.title}>
                    <span className="check-mark" aria-hidden="true">
                      ✓
                    </span>
                    <div>
                      <strong>{item.title}</strong>
                      <span>{item.body}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <img
              className="tall-photo"
              src="/photos/container-ship.jpg"
              alt={copy.papersPhotoAlt}
              width="1600"
              height="1067"
            />
          </Reveal>
        </section>

        <section className="section sand" id="shipping">
          <Reveal className="wrap">
            <p className="eyebrow">{copy.shipEyebrow}</p>
            <h2>{copy.shipTitle}</h2>
            <p className="section-lead">{copy.shipLead}</p>
            <div className="ship-grid">
              <article className="ship-card">
                <img
                  src="/photos/cars-lot.jpg"
                  alt={copy.roroAlt}
                  width="1200"
                  height="900"
                />
                <div>
                  <h3>{copy.roroTitle}</h3>
                  <ul>
                    {copy.roroPoints.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
              <article className="ship-card">
                <img
                  src="/photos/container-yard.jpg"
                  alt={copy.containerAlt}
                  width="1600"
                  height="1067"
                />
                <div>
                  <h3>{copy.containerTitle}</h3>
                  <ul>
                    {copy.containerPoints.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </div>
          </Reveal>
        </section>

        <section className="section sand who-section" id="who">
          <Reveal className="wrap">
            <p className="eyebrow">{copy.whoEyebrow}</p>
            <h2>{copy.whoTitle}</h2>
            <p className="section-lead">{copy.whoLead}</p>
            <div className="who-grid">
              {copy.audiences.map((item, index) => (
                <article
                  key={item.title}
                  className={`who-card accent-${WHO_ACCENTS[index]}`}
                >
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
            <figure className="banner">
              <img
                src="/photos/hero-port.jpg"
                alt={copy.whoBannerAlt}
                width="1800"
                height="1200"
              />
              <figcaption>{copy.whoBanner}</figcaption>
            </figure>
          </Reveal>
        </section>

        <section className="section request-section" id="request">
          <Reveal className="wrap">
            <div className="request-intro">
              <p className="eyebrow">{copy.requestEyebrow}</p>
              <h2 id="request-heading" tabIndex={-1}>
                {copy.requestTitle}
              </h2>
              <p className="section-lead">{copy.requestLead}</p>
            </div>
            <div className="request-grid">
              <RequestForm
                copy={copy}
                lang={lang}
                portId={portId}
                vehicleType={vehicleType}
                showWhatsAppHint={whatsappHint}
                onPortChange={setPortId}
                onVehicleChange={setVehicleType}
              />
              <TrackingDemo copy={copy} portId={portId} />
            </div>
          </Reveal>
        </section>

        <Faq copy={copy} />

        <section className="section cta-band">
          <div className="wrap cta-inner">
            <h2>{copy.ctaTitle}</h2>
            <p>{copy.ctaLead}</p>
            <div className="hero-actions">
              <a className="btn btn-amber" href="#request">
                {copy.requestCar} →
              </a>
              <button
                type="button"
                className="btn btn-whatsapp"
                onClick={openWhatsAppOrRequest}
              >
                <WhatsAppIcon />
                {copy.chatWhatsApp}
              </button>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="wrap">
          <p>{copy.footerLine}</p>
          <p>{copy.footerPhotos}</p>
        </div>
      </footer>
    </>
  )
}
