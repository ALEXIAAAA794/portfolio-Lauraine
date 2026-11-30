import { useLang } from '../hooks/useLang.jsx'
import Img from './Img.jsx'

export default function Hero() {
  const { t, u } = useLang()
  const photoAlt = t.hero.cards[0].alt
  return (
    <section className="hero" id="top">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-copy">
          <span className="eyebrow rise" style={{ '--d': '100ms' }}>
            <i className="dot" aria-hidden="true" />
            {u.hero.eyebrow}
          </span>
          <h1 className="hero-title">
            <span className="rise" style={{ '--d': '250ms' }}>Lauraine Winnie</span>
            <span className="rise accent" style={{ '--d': '400ms' }}>Ngouegni</span>
            <span className="hero-role rise" style={{ '--d': '480ms' }}>Digital Communication &amp; Project Management</span>
          </h1>
          <p className="hero-sub rise" style={{ '--d': '550ms' }}>{t.hero.intro}</p>
          <div className="hero-actions rise" style={{ '--d': '700ms' }}>
            <a className="pill pill-solid" href="#projets">{u.hero.btnProjects}</a>
            <a className="pill pill-ghost" href="#contact">{u.hero.btnContact}</a>
          </div>
        </div>

        <div className="hero-visual rise" style={{ '--d': '450ms' }}>
          <div className="photo">
            <span className="photo-ring" aria-hidden="true" />
            <div className="photo-circle">
              <Img id="portrait" alt={photoAlt} eager />
            </div>
            <div className="chip chip-a">
              <span>{u.hero.chips[0].label}</span>
              <strong>{u.hero.chips[0].value}</strong>
            </div>
            <div className="chip chip-b">
              <span>{u.hero.chips[1].label}</span>
              <strong>{u.hero.chips[1].value}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
