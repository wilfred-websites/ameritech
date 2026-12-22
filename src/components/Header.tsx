import type { Lang, Messages } from '../i18n/messages'

type HeaderProps = {
  copy: Messages
  lang: Lang
  onLangChange: (lang: Lang) => void
}

export function Header({ copy, lang, onLangChange }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="wordmark" href="#top">
          <span className="wordmark-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="28" height="28">
              <circle cx="16" cy="16" r="16" fill="#f2a516" />
              <path
                d="M7 19.5c2.2-6.4 5.4-9.4 9-9.4s6.8 3 9 9.4"
                fill="none"
                stroke="#0c1b2e"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M8.5 20.5h15"
                fill="none"
                stroke="#0c1b2e"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span>
            Ameri<span>Tech</span>
          </span>
        </a>
        <nav className="header-nav" aria-label={copy.brand}>
          <a href="#how">{copy.navHow}</a>
          <a href="#cars">{copy.navCars}</a>
          <a href="#track">{copy.navTrack}</a>
        </nav>
        <div className="lang-toggle" role="group" aria-label={copy.langLabel}>
          <button
            type="button"
            className={lang === 'en' ? 'is-active' : undefined}
            aria-pressed={lang === 'en'}
            onClick={() => onLangChange('en')}
          >
            {copy.langEn}
          </button>
          <button
            type="button"
            className={lang === 'fr' ? 'is-active' : undefined}
            aria-pressed={lang === 'fr'}
            onClick={() => onLangChange('fr')}
          >
            {copy.langFr}
          </button>
        </div>
      </div>
    </header>
  )
}
