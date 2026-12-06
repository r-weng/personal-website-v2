import { useStore } from '../store'

export function Hint() {
  const active = useStore((s) => s.active)
  const introDone = useStore((s) => s.introDone)
  return (
    <p className={`hint${introDone && !active ? ' is-visible' : ''}`}>
      Click on objects around my room to learn about me. Drag to look around.
    </p>
  )
}
