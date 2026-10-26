import Reveal from './Reveal.jsx'

export default function SectionHead({ num, title, id }) {
  return (
    <Reveal className="sec-head">
      <span className="sec-num">{num}.</span>
      <h2 className="sec-title" id={id}>{title}</h2>
      <span className="sec-line" aria-hidden="true" />
    </Reveal>
  )
}
