import { useEffect, useState } from 'react'
import { useInView } from '../hooks/useInView.js'

// Compteur qui monte jusqu'à la valeur quand il devient visible
export default function CountUp({ value, duration = 1400 }) {
  const [ref, inView] = useInView({ threshold: 0.5 })
  const target = parseInt(value, 10)
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(target)
      return
    }
    let raf = 0
    const t0 = performance.now()
    const step = (t) => {
      const p = Math.min(1, (t - t0) / duration)
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, target, duration])

  return <span ref={ref}>{n}</span>
}
