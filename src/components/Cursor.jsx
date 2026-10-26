import { useEffect, useRef } from 'react'

// Curseur personnalisé : point + anneau qui suit en douceur et grossit sur les liens
export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return

    document.documentElement.classList.add('has-cursor')
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0

    const move = (e) => {
      x = e.clientX; y = e.clientY
      dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
      dot.current.style.opacity = 1
      ring.current.style.opacity = 1
      const hot = e.target.closest?.('a, button, [role="button"], input, textarea, summary, label')
      ring.current.classList.toggle('is-hot', !!hot)
    }
    const leave = () => { dot.current.style.opacity = 0; ring.current.style.opacity = 0 }
    const tick = () => {
      rx += (x - rx) * 0.18
      ry += (y - ry) * 0.18
      ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      raf = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', leave)
    tick()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [])

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true"><span /></div>
      <div ref={dot} className="cursor-dot" aria-hidden="true"><span /></div>
    </>
  )
}
