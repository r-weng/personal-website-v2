import { useEffect, useRef } from 'react'
import { CameraControls } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import type { SectionId } from '../content'
import { prefersReducedMotion, useStore } from '../store'

type View = { pos: [number, number, number]; target: [number, number, number] }

const OVERVIEW: View = { pos: [10, 7.6, 10], target: [-0.2, 1.1, -0.4] }
const INTRO_START: View = { pos: [24, 17, 24], target: [-0.2, 1.4, -0.4] }

const VIEWS: Record<SectionId, View> = {
  about: { pos: [1.6, 4.2, 3.8], target: [-2.5, 1.0, -2.3] },
  projects: { pos: [3.0, 3.0, 2.8], target: [1.8, 1.7, -3.3] },
  experience: { pos: [2.2, 2.8, 3.4], target: [-3.5, 1.4, 1.2] },
  contact: { pos: [1.4, 3.2, 0.6], target: [-3.8, 2.8, -1.95] },
}

const isNarrow = () => window.matchMedia('(max-width: 760px)').matches

/** Pull the camera back on tall/narrow screens so the whole room still fits across. */
const fitFactor = (aspect: number) => Math.min(2.3, Math.max(1, 1.4 / aspect))

function fitted(view: View, factor: number): View {
  const pos = view.pos.map((p, i) => view.target[i] + (p - view.target[i]) * factor) as View['pos']
  return { pos, target: view.target }
}

/**
 * Owns the camera: intro fly-in, limited orbit in overview,
 * and a fly-to for whichever section is open.
 */
export function CameraRig() {
  const ref = useRef<CameraControls>(null)
  const active = useStore((s) => s.active)
  const introDone = useStore((s) => s.introDone)
  const finishIntro = useStore((s) => s.finishIntro)
  const size = useThree((s) => s.size)
  const factor = fitFactor(size.width / size.height)

  // Intro: start far away, then glide into the overview.
  useEffect(() => {
    const c = ref.current
    if (!c) return
    const animate = !prefersReducedMotion()
    c.smoothTime = 0.6
    const f = fitFactor(window.innerWidth / window.innerHeight)
    const start = fitted(INTRO_START, f)
    const end = fitted(OVERVIEW, f)
    c.setLookAt(...start.pos, ...start.target, false)
    const p = c.setLookAt(...end.pos, ...end.target, animate)
    p.then(finishIntro)
  }, [finishIntro])

  // Fly to the open section; leave room for the panel beside or below it.
  useEffect(() => {
    const c = ref.current
    if (!c || !introDone) return
    const animate = !prefersReducedMotion()
    // Section views only need a little extra room on narrow screens.
    const view = active ? fitted(VIEWS[active], Math.min(factor, 1.5)) : fitted(OVERVIEW, factor)
    c.smoothTime = 0.45
    c.setLookAt(...view.pos, ...view.target, animate)
    if (active) {
      if (isNarrow()) c.setFocalOffset(0, -0.9, 0, animate)
      else c.setFocalOffset(1.15, 0, 0, animate)
    } else {
      c.setFocalOffset(0, 0, 0, animate)
    }
  }, [active, introDone, factor])

  const overview = !active
  return (
    <CameraControls
      ref={ref}
      makeDefault
      enabled={introDone && overview}
      minPolarAngle={overview ? 0.55 : 0}
      maxPolarAngle={overview ? 1.25 : Math.PI}
      minAzimuthAngle={overview ? 0.2 : -Infinity}
      maxAzimuthAngle={overview ? 1.37 : Infinity}
      minDistance={overview ? 9 * factor : 0.5}
      maxDistance={overview ? 22 * factor : 60}
      dollySpeed={0.4}
      truckSpeed={0}
    />
  )
}
