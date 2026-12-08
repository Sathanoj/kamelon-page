import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import pt from './pt.json'
import en from './en.json'

type Lang = 'pt' | 'en'
export type Dict = typeof pt

const dictionaries: Record<Lang, Dict> = { pt, en }
const STORAGE_KEY = 'kamelon:lang'

type I18nContextValue = {
  lang: Lang
  t: (key: keyof Dict) => string
  setLang: (lang: Lang) => void
}

const I18nContext = createContext<I18nContextValue | null>(null)

function detectInitialLang(): Lang {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === 'pt' || stored === 'en') return stored
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => detectInitialLang())

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang)
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
  }, [lang])

  const value = useMemo<I18nContextValue>(
    () => ({
      lang,
      t: (key) => dictionaries[lang][key] ?? key,
      setLang: setLangState,
    }),
    [lang],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n deve ser usado dentro de I18nProvider')
  return ctx
}
