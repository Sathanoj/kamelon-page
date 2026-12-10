import { useState } from 'react'
import { useI18n } from '../i18n/I18nProvider'

const INSTALLERS = [
  {
    id: 'npm',
    labelKey: 'install.npm.label',
    command: 'npx kamelon init',
  },
  {
    id: 'windows',
    labelKey: 'install.windows.label',
    command: 'irm https://raw.githubusercontent.com/Sathanoj/Kamelon/main/install.ps1 | iex',
  },
  {
    id: 'linux',
    labelKey: 'install.linux.label',
    command: 'bash <(curl -fsSL https://raw.githubusercontent.com/Sathanoj/Kamelon/main/install.sh)',
  },
] as const

export default function Install() {
  const { t } = useI18n()
  const [copied, setCopied] = useState<string | null>(null)

  const handleCopy = async (id: string, command: string) => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(command)
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = command
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        textarea.remove()
      }
      setCopied(id)
      window.setTimeout(() => setCopied(null), 2000)
    } catch {
      setCopied(null)
    }
  }

  return (
    <section id="download" className="install">
      <div className="install__head">
        <p className="install__eyebrow">{t('install.eyebrow')}</p>
        <h2 className="install__title">{t('install.title')}</h2>
        <p className="install__subtitle">{t('install.subtitle')}</p>
      </div>
      <div className="install__grid">
        {INSTALLERS.map((installer) => (
          <div key={installer.id} className="install__card">
            <h3 className="install__os">{t(installer.labelKey)}</h3>
            <pre className="install__code">
              <code>{installer.command}</code>
            </pre>
            <button
              type="button"
              className="btn btn--ghost install__copy"
              onClick={() => void handleCopy(installer.id, installer.command)}
            >
              {copied === installer.id ? t('install.copied') : t('install.copy')}
            </button>
          </div>
        ))}
      </div>
      <p className="install__hint">
        {t('install.or')}{' '}
        <a href="https://github.com/Sathanoj/Kamelon/archive/refs/heads/main.zip">
          {t('install.zip')}
        </a>{' '}
        {t('install.or2')}{' '}
        <a
          href="https://github.com/Sathanoj/Kamelon"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t('install.repo')}
        </a>
      </p>
    </section>
  )
}
