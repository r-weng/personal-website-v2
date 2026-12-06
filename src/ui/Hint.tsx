import { useStore } from '../store'

export function Hint() {
  const active = useStore((s) => s.active)
  const introDone = useStore((s) => s.introDone)
  return (
    <p className={`hint${introDone && !active ? ' is-visible' : ''}`}>
      Click things in my room to learn about me · drag to look around
    </p>
  )
}
