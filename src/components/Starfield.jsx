import { useEffect, useRef } from 'react'

// Fond d'étoiles discret, léger dérive + scintillement
export default function Starfield() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, stars = [], raf = 0, frame = 0
    let base = '244,235,221', accent = '221,115,169'

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement)
      base = cs.getPropertyValue('--star-rgb').trim() || base
      accent = cs.getPropertyValue('--accent-rgb').trim() || accent
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.min(120, Math.round((w * h) / 11000))
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.1 + 0.3,
        vx: (Math.random() - 0.5) * 0.05,
        vy: (Math.random() - 0.5) * 0.05,
        p: Math.random() * Math.PI * 2,
        s: Math.random() * 0.02 + 0.006,
        a: Math.random() < 0.14,
      }))
    }

    const draw = () => {
      if (frame++ % 90 === 0) readColors()
      ctx.clearRect(0, 0, w, h)
      for (const s of stars) {
        s.x += s.vx; s.y += s.vy; s.p += s.s
        if (s.x < 0) s.x = w; if (s.x > w) s.x = 0
        if (s.y < 0) s.y = h; if (s.y > h) s.y = 0
        const o = 0.25 + 0.5 * (0.5 + 0.5 * Math.sin(s.p))
        ctx.fillStyle = `rgba(${s.a ? accent : base},${o})`
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }
      if (!reduce) raf = requestAnimationFrame(draw)
    }

    resize()
    readColors()
    draw()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} className="starfield" aria-hidden="true" />
}
