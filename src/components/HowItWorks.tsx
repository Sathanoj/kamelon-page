import { useI18n } from '../i18n/I18nProvider'

const STEPS = [
  { num: '01', titleKey: 'how.s1.title', textKey: 'how.s1.text' },
  { num: '02', titleKey: 'how.s2.title', textKey: 'how.s2.text' },
  { num: '03', titleKey: 'how.s3.title', textKey: 'how.s3.text' },
  { num: '04', titleKey: 'how.s4.title', textKey: 'how.s4.text' },
] as const

export default function HowItWorks() {
  const { t } = useI18n()

  return (
    <section id="como-funciona" className="how">
      <div className="how__head">
        <p className="how__eyebrow">{t('how.eyebrow')}</p>
        <h2 className="how__title">{t('how.title')}</h2>
        <p className="how__subtitle">{t('how.subtitle')}</p>
      </div>
      <ol className="how__steps">
        {STEPS.map((step) => (
          <li key={step.num} className="how__step">
            <span className="how__step-num">{step.num}</span>
            <h3 className="how__step-title">{t(step.titleKey)}</h3>
            <p className="how__step-text">{t(step.textKey)}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
