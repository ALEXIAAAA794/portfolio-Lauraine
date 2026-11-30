import { useLang } from '../hooks/useLang.jsx'
import { contact } from '../data/content.js'
import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'
import Img from './Img.jsx'
import { IconMail, IconPhone, IconLinkedin } from './Icons.jsx'

export default function Contact() {
  const { t, u } = useLang()
  const c = u.contact
  const words = t.footer.headline.split(' ')
  const last = words.pop()
  const first = words.join(' ')
  const rows = [
    { icon: <IconMail />, text: contact.email, href: `mailto:${contact.email}` },
    { icon: <IconPhone />, text: contact.phone, href: `tel:${contact.phoneHref}` },
    { icon: <IconLinkedin />, text: t.footer.linkedinText, href: contact.linkedin, external: true },
  ]

  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <span className="decor decor-zebra" aria-hidden="true" />
      <div className="wrap">
        <SectionHead num="04" title={c.title} id="contact-title" />
        <div className="contact-grid">
          <Reveal className="contact-copy">
            <h3 className="contact-headline">
              {first}<br /><span className="accent">{last}.</span>
            </h3>
            <p className="contact-sub">{t.footer.sub}</p>
            <ul className="contact-list">
              {rows.map((r) => (
                <li key={r.href}>
                  <span className="contact-icon">{r.icon}</span>
                  <a href={r.href} {...(r.external ? { target: '_blank', rel: 'noreferrer' } : {})}>{r.text}</a>
                </li>
              ))}
            </ul>
            <a className="pill pill-solid" href="/cv-lauraine-winnie-ngouegni.pdf" download>
              {t.footer.downloadCv}
            </a>
          </Reveal>
          <Reveal delay={120} className="contact-portrait-wrap">
            <Img id="portrait2" alt={t.hero.cards[1].alt} className="contact-portrait" />
          </Reveal>
        </div>
        <div className="foot">
          <span>{t.footer.rights}</span>
          <a href="#top">{t.footer.top} ↑</a>
        </div>
      </div>
    </section>
  )
}
