import { useRef, useState, type ReactNode } from 'react'
import { Html } from '@react-three/drei'
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import type { Group } from 'three'
import { useStore } from '../store'
import { redraw } from './redraw'

type Props = {
  label: string
  /** Where the hover label floats, relative to the group origin. */
  labelOffset?: [number, number, number]
  position?: [number, number, number]
  rotation?: [number, number, number]
  onActivate: () => void
  /** Hide the label while this hotspot's section is open. */
  isActive?: boolean
  children: ReactNode
}

/**
 * Wraps a room object so it lifts and squishes on hover (springy clay feel),
 * shows a label pill, and runs onActivate on click.
 */
export function Hotspot({ label, labelOffset = [0, 2, 0], position, rotation, onActivate, isActive, children }: Props) {
  const ref = useRef<Group>(null)
  const [hovered, setHovered] = useState(false)
  const introDone = useStore((s) => s.introDone)
  const velocity = useRef(0)
  const invalidate = useThree((s) => s.invalidate)

  useFrame((state, dt) => {
    const g = ref.current
    if (!g) return
    // Damped spring toward the target scale, so the hover overshoots a little.
    const target = hovered ? 1.05 : 1
    const k = 220
    const damping = 14
    const s = g.scale.y
    if (Math.abs(target - s) < 1e-4 && Math.abs(velocity.current) < 1e-3) return
    velocity.current += (k * (target - s) - damping * velocity.current) * Math.min(dt, 1 / 30)
    const next = s + velocity.current * Math.min(dt, 1 / 30)
    g.scale.set(1 + (next - 1) * 0.6, next, 1 + (next - 1) * 0.6)
    redraw(state, true)
  })

  const over = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    if (!introDone) return
    setHovered(true)
    document.body.style.cursor = 'pointer'
    invalidate()
  }
  const out = () => {
    setHovered(false)
    document.body.style.cursor = ''
    invalidate()
  }
  const click = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    // Ignore clicks that were really the end of a camera drag.
    if (!introDone || e.delta > 6) return
    onActivate()
  }

  return (
    <group position={position} rotation={rotation}>
      <group ref={ref} onPointerOver={over} onPointerOut={out} onClick={click}>
        {children}
      </group>
      {hovered && !isActive && (
        <Html position={labelOffset} center zIndexRange={[20, 0]} style={{ pointerEvents: 'none' }}>
          <div className="hotspot-label">{label}</div>
        </Html>
      )}
    </group>
  )
}
