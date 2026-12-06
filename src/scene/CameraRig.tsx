import { useEffect, useRef } from 'react'
import { CameraControls, CameraControlsImpl } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { MathUtils, PerspectiveCamera, Vector3 } from 'three'
import type { SectionId } from '../content'
import { prefersReducedMotion, useStore } from '../store'
import { redraw } from './redraw'

const { ACTION } = CameraControlsImpl
const UP = new Vector3(0, 1, 0)

type Vec3 = [number, number, number]
type View = { pos: Vec3; target: Vec3 }

/** Where the visitor stands: eye height, near the front-right corner. */
const EYE = new Vector3(3.0, 1.65, 3.2)
/** Default gaze: across the room toward the bed and window. */
const GAZE = new Vector3(-0.8, 1.2, -2.2)
/** Right-hand edge of the desk: the last thing worth showing on that side. */
const DESK_EDGE = new Vector3(3.05, 1.2, -2.75)
/** Intro starts looking down at the floor, then lifts to the default gaze. */
const INTRO_GAZE = new Vector3(-0.5, -2.5, -0.5)

const VIEWS: Record<SectionId, View> = {
  about: { pos: [0.2, 3.1, 1.7], target: [-2.5, 1.0, -2.3] },
  // Straight on, so the screen sits centred and square.
  projects: { pos: [1.8, 2.3, 0.6], target: [1.8, 1.85, -3.5] },
  experience: { pos: [0.2, 2.3, 2.6], target: [-3.5, 1.4, 1.2] },
  contact: { pos: [-0.4, 3.05, -0.3], target: [-3.8, 2.8, -1.95] },
}

/** Matches the CSS breakpoint where the panel becomes a bottom sheet. */
const NARROW = 760

/**
 * First-person look: orbit around a target at the eye, with the camera a hair behind it.
 * Rotating then turns the head in place instead of circling the room.
 */
function firstPerson(gaze: Vector3): View {
  const dir = gaze.clone().sub(EYE).normalize()
  const pos = EYE.clone().addScaledVector(dir, -0.01)
  return { pos: pos.toArray() as Vec3, target: EYE.toArray() as Vec3 }
}

/** Vertical FOV that keeps about 70° visible across, within sane limits. */
function fovFor(aspect: number) {
  const v = 2 * Math.atan(Math.tan(MathUtils.degToRad(35)) / aspect)
  return MathUtils.clamp(MathUtils.radToDeg(v), 50, 85)
}

/**
 * Where to look on spawn. On wide screens the default gaze would leave bare wall to the right of the desk,
 * so turn left until the desk's edge sits just inside the right of the view. That also brings in more of
 * the bookshelf. Narrow screens keep the default gaze.
 */
function spawnGaze(aspect: number) {
  const halfH = Math.atan(Math.tan(MathUtils.degToRad(fovFor(aspect) / 2)) * aspect)
  // Angles to the left of straight ahead (-z), seen from above.
  const leftOf = (p: Vector3) => Math.atan2(EYE.x - p.x, EYE.z - p.z)
  const base = leftOf(GAZE)
  // Half a degree of slack keeps the whole desk in view, with only a sliver of wall beyond it.
  const turn = Math.max(0, leftOf(DESK_EDGE) + halfH - MathUtils.degToRad(0.5) - base)
  return GAZE.clone().sub(EYE).applyAxisAngle(UP, turn).add(EYE)
}

/**
 * Owns the camera: stand-in-the-room intro, look-around while idle,
 * and a fly-to for whichever section is open.
 */
export function CameraRig() {
  const ref = useRef<CameraControls>(null)
  const active = useStore((s) => s.active)
  const introDone = useStore((s) => s.introDone)
  const finishIntro = useStore((s) => s.finishIntro)
  const get = useThree((s) => s.get)
  const size = useThree((s) => s.size)

  // Widen the lens on narrow screens instead of moving the camera (walls are in the way).
  useEffect(() => {
    const { camera } = get()
    if (!(camera instanceof PerspectiveCamera)) return
    camera.fov = fovFor(size.width / size.height)
    camera.updateProjectionMatrix()
  }, [get, size.width, size.height])

  // Intro: stand at the eye point looking down, then look up into the room.
  useEffect(() => {
    const c = ref.current
    if (!c) return
    const animate = !prefersReducedMotion()
    const { size } = get()
    const start = firstPerson(INTRO_GAZE)
    const end = firstPerson(spawnGaze(size.width / size.height))
    c.smoothTime = 0.9
    c.setLookAt(...start.pos, ...start.target, false)
    c.setLookAt(...end.pos, ...end.target, animate).then(finishIntro)
  }, [finishIntro, get])

  // Fly to the open section, or back to the eye point.
  useEffect(() => {
    const c = ref.current
    if (!c || !introDone) return
    const { size } = get()
    const view = active ? VIEWS[active] : firstPerson(spawnGaze(size.width / size.height))
    c.smoothTime = 0.45
    c.setLookAt(...view.pos, ...view.target, !prefersReducedMotion())
  }, [active, introDone, get])

  // While a panel is open, slide the rendered image so the object isn't hidden behind it:
  // left of the side panel on desktop, above the bottom sheet on phones.
  const shift = useRef({ x: 0, y: 0 })
  useFrame((state, dt) => {
    const cam = state.camera
    if (!(cam instanceof PerspectiveCamera)) return
    const { width: w, height: h } = state.size
    const narrow = w <= NARROW
    const tx = active && !narrow ? Math.min(232, w * 0.2) : 0
    const ty = active && narrow ? h * 0.24 : 0
    const s = shift.current
    const k = prefersReducedMotion() ? 1 : 1 - Math.exp(-dt * 6)
    s.x += (tx - s.x) * k
    s.y += (ty - s.y) * k
    if (Math.abs(tx - s.x) < 0.5) s.x = tx
    if (Math.abs(ty - s.y) < 0.5) s.y = ty
    if (s.x === 0 && s.y === 0) {
      if (cam.view?.enabled) cam.clearViewOffset()
    } else {
      cam.setViewOffset(w, h, s.x, s.y, w, h)
    }
    if (s.x !== tx || s.y !== ty) redraw(state)
  })

  const lookingAround = !active
  return (
    <CameraControls
      ref={ref}
      makeDefault
      enabled={introDone && lookingAround}
      // Slow, "grab the room" drag: drag right to look left, like Street View.
      azimuthRotateSpeed={-0.22}
      polarRotateSpeed={-0.22}
      // Look down ~50°, up ~35°. (The camera sits behind the target, so "down" is a smaller polar angle.)
      minPolarAngle={lookingAround ? Math.PI / 2 - 0.9 : 0}
      maxPolarAngle={lookingAround ? Math.PI / 2 + 0.6 : Math.PI}
      mouseButtons={{ left: ACTION.ROTATE, middle: ACTION.NONE, right: ACTION.NONE, wheel: ACTION.NONE }}
      touches={{ one: ACTION.TOUCH_ROTATE, two: ACTION.NONE, three: ACTION.NONE }}
    />
  )
}
