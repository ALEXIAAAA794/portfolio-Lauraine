import { useEffect, useState } from 'react'
import { useLang } from '../hooks/useLang.jsx'
import { IconSun, IconMoon } from './Icons.jsx'

export default function Navbar() {
  const { u, lang, setLang, langs } = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('top')
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || 'dark')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Section active (surlignage du lien)
  useEffect(() => {
    const ids = ['top', 'about', 'projets', 'contact']
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('theme', next) } catch { /* ignore */ }
  }
  const close = () => setOpen(false)

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-inner">
        <a className="logo" href="#top" aria-label={u.nav.home} onClick={close}>
          <span>L</span>auraine W.
        </a>

        <nav className={`nav-menu ${open ? 'is-open' : ''}`} id="menu" aria-label="Navigation">
          <ul className="nav-links">
            {u.nav.links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className={`nav-link ${active === l.id ? 'is-active' : ''}`}
                  aria-current={active === l.id ? 'true' : undefined}
                  onClick={close}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-tools">
            <div className="lang-switch" role="group" aria-label={u.nav.lang}>
              {langs.map((code) => (
                <button
                  key={code}
                  type="button"
                  className={`lang-btn ${lang === code ? 'is-active' : ''}`}
                  aria-pressed={lang === code}
                  onClick={() => setLang(code)}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? u.nav.toLight : u.nav.toDark}
            >
              {theme === 'dark' ? <IconSun /> : <IconMoon />}
            </button>
            <a className="pill pill-solid pill-sm" href="#contact" onClick={close}>
              {u.nav.cta}
            </a>
          </div>
        </nav>

        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">{u.nav.menu}</span>
          <span className={`burger ${open ? 'is-open' : ''}`} aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}
