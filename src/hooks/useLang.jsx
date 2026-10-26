import { createContext, useContext, useEffect, useState } from 'react'
import { content } from '../data/content.js'
import { ui } from '../data/ui.js'

const LangContext = createContext(null)
const LANGS = ['it', 'en', 'fr']

function initialLang() {
  try {
    const saved = localStorage.getItem('lang')
    if (LANGS.includes(saved)) return saved
  } catch {
    /* stockage indisponible */
  }
  return 'it' // langue par défaut
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem('lang', lang)
    } catch {
      /* ignore */
    }
  }, [lang])

  return (
    <LangContext.Provider value={{ lang, setLang, langs: LANGS, t: content[lang], u: ui[lang] }}>
      {children}
    </LangContext.Provider>
  )
}

export const useLang = () => useContext(LangContext)
