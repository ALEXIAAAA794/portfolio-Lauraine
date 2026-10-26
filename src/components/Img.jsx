import { useState } from 'react'
import { IMG } from '../data/images.js'

// Image locale (public/images) → sinon URL du site Lovable → sinon bloc décoratif
export default function Img({ id, alt, className = '', eager = false }) {
  const item = IMG[id]
  const [stage, setStage] = useState(0)

  if (!item || stage > 1) {
    return <div role="img" aria-label={alt} className={`img-fallback ${className}`} />
  }
  const src = stage === 0 ? `${import.meta.env.BASE_URL}images/${item.file}` : item.remote

  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setStage((s) => s + 1)}
    />
  )
}
