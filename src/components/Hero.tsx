import { useI18n } from '../i18n/I18nProvider'

export default function Hero() {
  const { t } = useI18n()

  return (
    <section className="hero">
      <p className="hero__eyebrow">{t('hero.eyebrow')}</p>
      <h1 className="hero__title">{t('hero.title')}</h1>
      <p className="hero__tagline">{t('hero.tagline')}</p>
      <div className="hero__actions">
        <a className="btn btn--primary" href="#como-funciona">
          {t('hero.cta.how')}
        </a>
        <a className="btn btn--ghost" href="#download">
          {t('hero.cta.download')}
        </a>
      </div>
    </section>
  )
}
