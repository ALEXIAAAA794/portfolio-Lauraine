import { useEffect, useRef, useState } from 'react'
import { useLang } from '../hooks/useLang.jsx'
import { contact, videos } from '../data/content.js'
import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'
import Img from './Img.jsx'
import { IconPlus, IconClose, IconExternal } from './Icons.jsx'

// Assemble la liste des projets à partir du contenu (expérience, événements, créativité)
function buildProjects(t, u) {
  const e = t.experience
  const links = (arr) => arr.filter((l) => l.href)
  const list = []

  list.push({
    key: 'caud',
    tag: t.caud.tag,
    title: t.caud.title,
    text: t.caud.text,
    bullets: t.caud.bullets,
    pills: ['Social Media', 'Contenuti', 'Eventi'],
    images: [],
    links: [],
  })

  list.push({
    key: 'aecv',
    tag: `AECV · ${e.year}`,
    title: e.role,
    text: e.company,
    bullets: e.bullets,
    pills: ['TikTok', 'CapCut Pro', 'Brochure'],
    images: [
      { id: 'brochure', caption: e.brochureAlt },
      { id: 'tiktok', caption: e.tiktokAlt },
    ],
    links: [
      ...links([
        { href: videos.aecv, label: e.videoAecv },
        { href: videos.office, label: e.videoOffice },
      ]),
      { href: contact.tiktok, label: e.tiktokLink },
    ],
  })

  list.push({
    key: 'university',
    tag: t.university.tag,
    title: t.university.title,
    text: t.university.text,
    bullets: t.university.bullets,
    pills: ['Project Management', 'Neuromarketing', 'Jamovi'],
    images: [],
    links: [],
  })

  t.events.items.forEach((ev, i) => {
    list.push({
      key: `ev${i}`,
      tag: ev.tag,
      title: ev.title,
      text: ev.text,
      bullets: ev.bullets,
      pills: [ev.tag, ...(i === 3 ? ['WhatsApp', 'Teaser'] : [])],
      images: ev.images.map((im) => ({ id: im.id, caption: im.caption })),
      imageLinks: i === 2
        ? { p7: [{ href: 'https://vt.tiktok.com/ZSg4anH4Y/', label: `${t.events.watch} · TikTok` }] }
        : i === 4
          ? { p10: [{ href: 'https://vt.tiktok.com/ZSg4CRNxf/', label: `${t.events.watch} · TikTok` }] }
          : {},
      links: links(ev.videos.map((v) => ({ href: videos[v.key], label: `${t.events.watch} · ${v.label}` }))),
    })
  })

  list.push({
    key: 'crea',
    tag: t.services.items[4].title,
    title: t.creativity.title,
    text: t.creativity.text,
    bullets: [],
    pills: t.services.items[4].tags,
    images: t.creativity.items.map((im) => ({ id: im.id, caption: im.caption })),
    links: [],
  })
  return list
}

const pad = (n) => String(n + 1).padStart(2, '0')

function Modal({ project, onClose, u }) {
  const ref = useRef(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (!d.open) d.showModal()
    document.documentElement.classList.add('modal-open')
    return () => document.documentElement.classList.remove('modal-open')
  }, [])

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby="modal-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      <div className="modal-card">
        <div className="modal-top">
          <span className="pill-tag">{project.tag}</span>
          <button type="button" className="icon-btn" onClick={() => ref.current.close()} aria-label={u.projects.close}>
            <IconClose />
          </button>
        </div>
        <h3 className="modal-title" id="modal-title">{project.title}</h3>
        <p className="modal-text">{project.text}</p>
        {project.bullets.length > 0 && (
          <ul className="bullets">
            {project.bullets.map((b) => <li key={b}>{b}</li>)}
          </ul>
        )}
        {project.links.length > 0 && (
          <div className="link-row">
            {project.links.map((l) => (
              <a key={l.href} className="pill pill-ghost pill-sm" href={l.href} target="_blank" rel="noreferrer">
                {l.label} <IconExternal />
              </a>
            ))}
          </div>
        )}
        {project.images.length > 0 && (
          <>
            <h4 className="modal-sub">{u.projects.photos}</h4>
            <div className="shots">
              {project.images.map((im, i) => (
                <figure className="shot" key={im.id + i}>
                  <Img id={im.id} alt={im.caption} />
                  <figcaption>{im.caption}</figcaption>
                  {(project.imageLinks?.[im.id] || []).map((link) => (
                    <a key={link.href} className="pill pill-ghost pill-sm shot-link" href={link.href} target="_blank" rel="noreferrer">
                      {link.label} <IconExternal />
                    </a>
                  ))}
                </figure>
              ))}
            </div>
          </>
        )}
      </div>
    </dialog>
  )
}

function Card({ p, i, onOpen, u }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  const video = p.links.find((l) => l.href)
  return (
    <Reveal as="article" delay={(i % 2) * 120} className={`card ${i === 0 ? 'card-wide' : ''}`} onPointerMove={onMove}>
      <span className="card-print" aria-hidden="true" />
      <div className="card-top">
        <span className="card-num" aria-hidden="true">{pad(i)}</span>
        <div className="card-actions">
          {video && (
            <a className="icon-btn" href={video.href} target="_blank" rel="noreferrer" aria-label={`${u.projects.openVideo} — ${p.title}`}>
              <IconExternal />
            </a>
          )}
          <button type="button" className="icon-btn" onClick={() => onOpen(p)} aria-label={`${u.projects.details} — ${p.title}`}>
            <IconPlus />
          </button>
        </div>
      </div>
      <h3 className="card-title">{p.title}</h3>
      <p className="card-text">{p.text}</p>
      <ul className="chips chips-sm">
        {p.pills.map((x) => <li key={x}>{x}</li>)}
      </ul>
    </Reveal>
  )
}

export default function Projects() {
  const { t, u } = useLang()
  const projects = buildProjects(t, u)
  const [open, setOpen] = useState(null)

  return (
    <section className="section" id="projets" aria-labelledby="projets-title">
      <div className="wrap">
        <SectionHead num="03" title={u.projects.title} id="projets-title" />
        <div className="cards">
          {projects.map((p, i) => (
            <Card key={p.key} p={p} i={i} u={u} onOpen={setOpen} />
          ))}
        </div>
      </div>
      {open && <Modal project={open} u={u} onClose={() => setOpen(null)} />}
    </section>
  )
}
