import { useI18n } from '../i18n/I18nProvider'

export default function Header() {
  const { lang, setLang } = useI18n()

  return (
    <header className="header">
      <a className="header__brand" href="#top">
        Kamelon
      </a>
      <div className="header__lang" role="group" aria-label="Idioma / Language">
        <button
          type="button"
          className="header__lang-btn"
          aria-pressed={lang === 'pt'}
          onClick={() => setLang('pt')}
        >
          PT
        </button>
        <button
          type="button"
          className="header__lang-btn"
          aria-pressed={lang === 'en'}
          onClick={() => setLang('en')}
        >
          EN
        </button>
      </div>
    </header>
  )
}
