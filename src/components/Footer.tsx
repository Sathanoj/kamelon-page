import { useI18n } from '../i18n/I18nProvider'

export default function Footer() {
  const { t } = useI18n()

  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__brand">Kamelon</p>
        <ul className="footer__links">
          <li>
            <a href="https://github.com/Sathanoj" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a href="mailto:jonathassmnz@gmail.com">Email</a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/jonathas-menezes/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </li>
        </ul>
        <p className="footer__rights">{t('footer.rights')}</p>
      </div>
    </footer>
  )
}
