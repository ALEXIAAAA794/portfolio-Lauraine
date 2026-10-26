import { useLang } from '../hooks/useLang.jsx'
import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'
import CountUp from './CountUp.jsx'

export default function About() {
  const { t, u } = useLang()
  const cards = [
    { title: t.diplomas.title, chips: t.diplomas.items.map((d) => d.title) },
    { title: t.skills.title, chips: t.skills.list },
    { title: t.skills.toolsTitle, chips: t.skills.tools },
    { title: t.skills.langsTitle, chips: t.skills.langs },
  ]
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <span className="decor decor-leopard" aria-hidden="true" />
      <div className="wrap">
        <SectionHead num="02" title={t.about.title} id="about-title" />
        <div className="about-grid">
          <Reveal className="about-copy">
            <p className="about-lead">{t.about.lead}</p>
            <p className="about-more">{t.about.more}</p>
            <dl className="stats">
              {u.about.stats.map(([v, l]) => (
                <div key={l}>
                  <dt><CountUp value={v} /><span className="plus">+</span></dt>
                  <dd>{l}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="bento">
            {cards.map((c, i) => (
              <Reveal key={c.title} delay={i * 110} className="bento-card">
                <h3>{c.title}</h3>
                <ul className="chips">
                  {c.chips.map((x) => <li key={x}>{x}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
