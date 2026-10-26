import { Rosette } from './Icons.jsx'

const ITEMS = ['Social Media', 'Content Creation', 'Video Editing', 'CapCut Pro', 'Canva', 'InShot', 'TikTok', 'Instagram', 'Italiano', 'English', 'Français']

export default function Marquee() {
  const row = (hidden) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {ITEMS.map((x) => (
        <li key={x}>
          <span>{x}</span>
          <Rosette />
        </li>
      ))}
    </ul>
  )
  return (
    <div className="marquee" role="presentation">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
