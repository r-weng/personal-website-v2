import { useEffect, useState } from 'react'
import { useProgress } from '@react-three/drei'

/** Covers the canvas until assets load, then fades away. Ready for GLBs later. */
export function Loader() {
  const { active, progress } = useProgress()
  const [gone, setGone] = useState(false)
  const done = !active

  useEffect(() => {
    if (!done) return
    const t = window.setTimeout(() => setGone(true), 700)
    return () => window.clearTimeout(t)
  }, [done])

  if (gone) return null
  return (
    <div className={`loader${done ? ' is-done' : ''}`} role="status" aria-live="polite">
      <p className="loader-title">rui's room</p>
      <p className="loader-progress">{done ? 'come on in' : `${Math.round(progress)}%`}</p>
    </div>
  )
}
