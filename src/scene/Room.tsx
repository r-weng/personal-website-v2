import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Path, Shape, type Group } from 'three'
import { useStore } from '../store'
import { Block, ClayCylinder, ClaySphere } from './primitives'
import { Hotspot } from './Hotspot'
import { redraw } from './redraw'
import { clay } from './palette'

/*
 * Blockout of the bedroom, built from rounded "clay" primitives.
 * Floor top sits at y = 0, ceiling at y = 4.6. Walls sit at x = ±4 and z = ±4.
 * The visitor stands inside, near the front-right corner (see CameraRig).
 * Each object gets swapped for a Blender GLB in the modeling phase.
 */

export function Room() {
  return (
    <group>
      <Shell />
      <Window />
      <Bed />
      <Nightstand />
      <Desk />
      <Bookshelf />
      <PhotoWall />
      <Door />
      <Clock />
      <CeilingLight />
      <Rug />
      <Pet />
    </group>
  )
}

function Shell() {
  return (
    <group>
      <Block size={[8.4, 0.5, 8.4]} position={[0, -0.25, 0]} color={clay.floor} radius={0.12} />
      {/* Back and left walls cast shadows; front, right and ceiling don't, so the sun still reaches in.
          Walls have square edges: a rounded top edge shows as a curved lip under the ceiling. */}
      <BackWall />
      <Block size={[0.3, 4.6, 8.4]} position={[-4.05, 2.3, 0]} color={clay.wall} radius={0.001} />
      <Block size={[8.4, 4.6, 0.3]} position={[0, 2.3, 4.05]} color={clay.wall} radius={0.001} castShadow={false} />
      <Block size={[0.3, 4.6, 8.4]} position={[4.05, 2.3, 0]} color={clay.wall} radius={0.001} castShadow={false} />
      <Block size={[8.4, 0.3, 8.4]} position={[0, 4.75, 0]} color={clay.white} radius={0.1} castShadow={false} />
      {/* Baseboards */}
      <Block size={[7.8, 0.22, 0.08]} position={[0, 0.11, -3.88]} color={clay.white} radius={0.03} />
      <Block size={[0.08, 0.22, 7.8]} position={[-3.88, 0.11, 0]} color={clay.white} radius={0.03} />
      <Block size={[7.8, 0.22, 0.08]} position={[0, 0.11, 3.88]} color={clay.white} radius={0.03} castShadow={false} />
      <Block size={[0.08, 0.22, 7.8]} position={[3.88, 0.11, 0]} color={clay.white} radius={0.03} castShadow={false} />
    </group>
  )
}

/** Window opening in the back wall (world coordinates). Window() is built around this hole. */
const OPENING = { x0: -2.775, x1: -1.025, y0: 2.075, y1: 3.425 }

/**
 * Back wall as one solid with the window hole cut through it.
 * Built from separate blocks, the joins showed as thin lines above and below the window.
 */
function BackWall() {
  const shape = useMemo(() => {
    const s = new Shape()
    s.moveTo(-4.2, 0)
    s.lineTo(4.2, 0)
    s.lineTo(4.2, 4.6)
    s.lineTo(-4.2, 4.6)
    s.closePath()
    const { x0, x1, y0, y1 } = OPENING
    const hole = new Path()
    hole.moveTo(x0, y0)
    hole.lineTo(x0, y1)
    hole.lineTo(x1, y1)
    hole.lineTo(x1, y0)
    hole.closePath()
    s.holes.push(hole)
    return s
  }, [])
  return (
    <mesh position={[0, 0, -4.2]} castShadow receiveShadow>
      <extrudeGeometry args={[shape, { depth: 0.3, bevelEnabled: false }]} />
      <meshStandardMaterial color={clay.wall} roughness={0.85} />
    </mesh>
  )
}

function Window() {
  return (
    <group position={[-1.9, 2.75, -3.9]}>
      {/*
       * The opening is 1.75 x 1.35. No piece shares a surface with the sides of the opening
       * (shared surfaces flicker as stripes): the trim overlaps the opening slightly, and the sash
       * and divider run a little way into the wall.
       */}
      {/* Trim around the opening, on the room side of the wall. Its bottom edge is sunk into the sill; the
          horizontal bars are a hair thinner so the bars' faces don't coincide at the corners. */}
      <Block size={[0.185, 1.73, 0.16]} position={[-0.9575, -0.015, 0]} color={clay.white} radius={0.05} />
      <Block size={[0.185, 1.73, 0.16]} position={[0.9575, -0.015, 0]} color={clay.white} radius={0.05} />
      <Block size={[2.1, 0.185, 0.156]} position={[0, 0.7575, 0]} color={clay.white} radius={0.05} />
      <Block size={[2.1, 0.215, 0.156]} position={[0, -0.7725, 0]} color={clay.white} radius={0.05} />
      {/*
       * Sash, glass and divider sit back in the outer plane of the wall. If they sat on the room side,
       * the side of the opening would cover part of one pane when seen at an angle, so the panes would look uneven.
       */}
      <group position={[0, 0, -0.2]}>
        <Block size={[0.12, 1.39, 0.1]} position={[-0.835, 0, 0]} color={clay.white} radius={0.03} />
        <Block size={[0.12, 1.39, 0.1]} position={[0.835, 0, 0]} color={clay.white} radius={0.03} />
        <Block size={[1.79, 0.12, 0.1]} position={[0, 0.635, 0]} color={clay.white} radius={0.03} />
        <Block size={[1.79, 0.12, 0.1]} position={[0, -0.635, 0]} color={clay.white} radius={0.03} />
        <Block size={[0.07, 1.2, 0.08]} position={[0, 0, 0]} color={clay.white} radius={0.02} />
        {/* Faint glass so it still reads as a window */}
        <mesh position={[0, 0, -0.02]}>
          <planeGeometry args={[1.75, 1.35]} />
          <meshBasicMaterial color={clay.white} transparent opacity={0.12} depthWrite={false} />
        </mesh>
      </group>
      {/* Sill */}
      <Block size={[2.3, 0.12, 0.35]} position={[0, -0.9, 0.12]} color={clay.white} radius={0.05} />
    </group>
  )
}

function Bed() {
  const open = useStore((s) => s.open)
  const active = useStore((s) => s.active)
  return (
    <Hotspot label="About" position={[-2.65, 0, -2.4]} labelOffset={[0, 1.7, 0]} onActivate={() => open('about')} isActive={active === 'about'}>
      <Block size={[2.0, 0.45, 3.0]} position={[0, 0.33, 0]} color={clay.white} radius={0.12} />
      <Block size={[2.1, 1.25, 0.25]} position={[0, 0.72, -1.42]} color={clay.peachDeep} radius={0.12} />
      <Block size={[1.9, 0.3, 2.85]} position={[0, 0.7, 0.02]} color={clay.sky} radius={0.14} />
      <Block size={[1.3, 0.28, 0.62]} position={[0, 0.98, -1.0]} color={clay.white} radius={0.13} />
      <Block size={[1.98, 0.22, 1.8]} position={[0, 0.9, 0.55]} color={clay.mint} radius={0.1} />
    </Hotspot>
  )
}

function Nightstand() {
  const night = useStore((s) => s.night)
  const toggleNight = useStore((s) => s.toggleNight)
  return (
    <group position={[-0.95, 0, -3.45]}>
      <Block size={[0.8, 0.8, 0.7]} position={[0, 0.4, 0]} color={clay.white} radius={0.1} />
      <Block size={[0.6, 0.22, 0.04]} position={[0, 0.5, 0.36]} color={clay.peach} radius={0.02} />
      {/* Book stack: current read */}
      <Block size={[0.42, 0.07, 0.3]} position={[0.12, 0.84, 0.12]} color={clay.sky} radius={0.02} />
      <Block size={[0.38, 0.07, 0.28]} position={[0.12, 0.91, 0.12]} rotation={[0, 0.2, 0]} color={clay.butter} radius={0.02} />
      <Hotspot label={night ? 'Lights on' : 'Lights off'} position={[-0.18, 0.8, -0.1]} labelOffset={[0, 1.0, 0]} onActivate={toggleNight}>
        <ClayCylinder color={clay.ink} args={[0.12, 0.14, 0.08]} position={[0, 0.04, 0]} />
        <ClayCylinder color={clay.ink} args={[0.025, 0.025, 0.4]} position={[0, 0.27, 0]} />
        <mesh position={[0, 0.55, 0]} castShadow>
          <cylinderGeometry args={[0.15, 0.27, 0.3, 32]} />
          <meshStandardMaterial
            color={clay.peach}
            roughness={0.85}
            emissive={clay.butter}
            emissiveIntensity={night ? 0.9 : 0}
          />
        </mesh>
        {/* No lamp shadows: point-light shadows cost 6 extra renders a frame and cast the window sill up the wall. */}
        {night && <pointLight position={[0, 0.45, 0.1]} color="#FFC98A" intensity={6} distance={10} decay={1.2} />}
      </Hotspot>
    </group>
  )
}

function Desk() {
  const open = useStore((s) => s.open)
  const active = useStore((s) => s.active)
  const night = useStore((s) => s.night)
  return (
    <Hotspot label="Projects" position={[1.8, 0, -3.3]} labelOffset={[0, 2.6, 0]} onActivate={() => open('projects')} isActive={active === 'projects'}>
      {/* Table */}
      <Block size={[2.5, 0.16, 1.1]} position={[0, 1.2, 0]} color={clay.wood} radius={0.07} />
      {[-1.1, 1.1].flatMap((x) =>
        [-0.42, 0.42].map((z) => (
          <Block key={`${x}${z}`} size={[0.14, 1.14, 0.14]} position={[x, 0.57, z]} color={clay.wood} radius={0.06} />
        )),
      )}
      {/* Monitor */}
      <Block size={[0.12, 0.35, 0.12]} position={[0, 1.45, -0.25]} color={clay.ink} radius={0.05} />
      <Block size={[0.5, 0.05, 0.3]} position={[0, 1.3, -0.25]} color={clay.ink} radius={0.02} />
      <Block size={[1.3, 0.82, 0.12]} position={[0, 1.95, -0.25]} color={clay.ink} radius={0.08} />
      <mesh position={[0, 1.95, -0.185]}>
        <planeGeometry args={[1.14, 0.66]} />
        <meshStandardMaterial color={clay.screen} emissive={clay.screen} emissiveIntensity={night ? 0.55 : 0.35} />
      </mesh>
      {night && <pointLight position={[0, 1.95, 0.4]} color={clay.mint} intensity={3} distance={4} decay={1.8} />}
      {/* Keyboard, mug */}
      <Block size={[0.85, 0.05, 0.3]} position={[0, 1.31, 0.22]} color={clay.white} radius={0.02} />
      <ClayCylinder color={clay.butter} args={[0.09, 0.09, 0.2]} position={[0.85, 1.38, 0.1]} />
      {/* Chair */}
      <group position={[0, 0, 1.0]}>
        <ClayCylinder color={clay.ink} args={[0.05, 0.05, 0.6]} position={[0, 0.35, 0]} />
        <ClayCylinder color={clay.ink} args={[0.32, 0.32, 0.06]} position={[0, 0.04, 0]} />
        <Block size={[0.85, 0.16, 0.8]} position={[0, 0.72, 0]} color={clay.sky} radius={0.07} />
        <Block size={[0.85, 0.85, 0.16]} position={[0, 1.2, 0.36]} color={clay.sky} radius={0.07} />
      </group>
    </Hotspot>
  )
}

const BOOK_COLORS = [clay.peach, clay.sky, clay.mint, clay.butter, clay.peachDeep, clay.white, clay.mintDeep]

function Bookshelf() {
  const open = useStore((s) => s.open)
  const active = useStore((s) => s.active)
  const shelfYs = [0.08, 0.72, 1.36, 2.0]
  return (
    <Hotspot label="Experience" position={[-3.55, 0, 1.2]} labelOffset={[0.3, 3.1, 0]} onActivate={() => open('experience')} isActive={active === 'experience'}>
      <Block size={[0.1, 2.64, 1.7]} position={[-0.26, 1.32, 0]} color={clay.white} radius={0.04} />
      <Block size={[0.62, 2.64, 0.1]} position={[0, 1.32, -0.8]} color={clay.white} radius={0.04} />
      <Block size={[0.62, 2.64, 0.1]} position={[0, 1.32, 0.8]} color={clay.white} radius={0.04} />
      {[...shelfYs, 2.64].map((y) => (
        <Block key={y} size={[0.62, 0.08, 1.7]} position={[0, y, 0]} color={clay.white} radius={0.03} />
      ))}
      {shelfYs.map((y, row) =>
        Array.from({ length: 6 - (row % 2) }, (_, i) => {
          const h = 0.38 + ((i * 7 + row * 3) % 5) * 0.035
          return (
            <Block
              key={`${row}-${i}`}
              size={[0.42, h, 0.15]}
              position={[0, y + 0.04 + h / 2, -0.6 + i * 0.2]}
              color={BOOK_COLORS[(i + row * 2) % BOOK_COLORS.length]}
              radius={0.03}
            />
          )
        }),
      )}
    </Hotspot>
  )
}

function PhotoWall() {
  const open = useStore((s) => s.open)
  const active = useStore((s) => s.active)
  const frames: { y: number; z: number; tilt: number; color: string }[] = [
    { y: 2.9, z: -2.75, tilt: 0.06, color: clay.sky },
    { y: 2.55, z: -1.95, tilt: -0.05, color: clay.peach },
    { y: 3.05, z: -1.2, tilt: 0.04, color: clay.mint },
  ]
  return (
    <Hotspot label="Contact" position={[-3.86, 0, 0]} labelOffset={[0.4, 3.7, -1.95]} onActivate={() => open('contact')} isActive={active === 'contact'}>
      {frames.map((f) => (
        <group key={f.z} position={[0, f.y, f.z]} rotation={[f.tilt, 0, 0]}>
          <Block size={[0.06, 0.72, 0.62]} color={clay.white} radius={0.025} />
          <Block size={[0.02, 0.5, 0.5]} position={[0.035, 0.06, 0]} color={f.color} radius={0.009} />
        </group>
      ))}
    </Hotspot>
  )
}

/** Bedroom door on the front wall, behind where the visitor starts. */
function Door() {
  return (
    <group position={[-1.6, 0, 3.9]}>
      <Block size={[1.4, 2.5, 0.06]} position={[0, 1.25, -0.01]} color={clay.white} radius={0.03} castShadow={false} />
      <Block size={[1.15, 2.3, 0.1]} position={[0, 1.15, -0.06]} color={clay.peachDeep} radius={0.05} castShadow={false} />
      <Block size={[0.85, 0.8, 0.03]} position={[0, 1.6, -0.12]} color={clay.peach} radius={0.03} castShadow={false} />
      <Block size={[0.85, 0.6, 0.03]} position={[0, 0.55, -0.12]} color={clay.peach} radius={0.03} castShadow={false} />
      <ClaySphere color={clay.butter} radius={0.07} position={[0.42, 1.1, -0.16]} castShadow={false} />
    </group>
  )
}

/** Wall clock whose hands show the visitor's local time. */
function Clock() {
  const hour = useRef<Group>(null)
  const minute = useRef<Group>(null)
  const gl = useThree((s) => s.gl)
  const invalidate = useThree((s) => s.invalidate)

  // The canvas only draws on demand, so tick once a second (with fresh shadows: the hands cast them).
  useEffect(() => {
    const id = window.setInterval(() => {
      gl.shadowMap.needsUpdate = true
      invalidate()
    }, 1000)
    return () => window.clearInterval(id)
  }, [gl, invalidate])

  useFrame(() => {
    const now = new Date()
    const m = now.getMinutes() + now.getSeconds() / 60
    const h = (now.getHours() % 12) + m / 60
    // The face looks toward +z, so clockwise is a negative turn about z.
    if (hour.current) hour.current.rotation.z = -(h / 12) * Math.PI * 2
    if (minute.current) minute.current.rotation.z = -(m / 60) * Math.PI * 2
  })

  return (
    <group position={[0.15, 3.05, -3.86]}>
      <ClayCylinder color={clay.sky} args={[0.4, 0.4, 0.08]} rotation={[Math.PI / 2, 0, 0]} />
      <mesh position={[0, 0, 0.045]}>
        <circleGeometry args={[0.32, 40]} />
        <meshStandardMaterial color={clay.white} roughness={0.9} />
      </mesh>
      {/* Each hand pivots at the centre and points up (12 o'clock) before turning. */}
      <group ref={minute} position={[0, 0, 0.06]}>
        <Block size={[0.04, 0.24, 0.02]} position={[0, 0.1, 0]} color={clay.ink} radius={0.009} />
      </group>
      <group ref={hour} position={[0, 0, 0.065]}>
        <Block size={[0.045, 0.17, 0.02]} position={[0, 0.065, 0]} color={clay.ink} radius={0.009} />
      </group>
    </group>
  )
}

function CeilingLight() {
  const night = useStore((s) => s.night)
  return (
    <mesh position={[0, 4.56, 0]}>
      <cylinderGeometry args={[0.5, 0.55, 0.12, 40]} />
      <meshStandardMaterial color={clay.white} emissive={clay.butter} emissiveIntensity={night ? 0 : 0.25} roughness={0.8} />
    </mesh>
  )
}

function Rug() {
  return (
    <mesh position={[0, 0.02, 0]} scale={[1, 1, 0.72]} receiveShadow>
      <cylinderGeometry args={[1.7, 1.7, 0.04, 48]} />
      <meshStandardMaterial color={clay.mint} roughness={1} />
    </mesh>
  )
}

/** Easter egg: click the pet and it hops. */
function Pet() {
  const ref = useRef<Group>(null)
  const hop = useRef(0)
  const night = useStore((s) => s.night)
  const invalidate = useThree((s) => s.invalidate)

  useFrame((state, dt) => {
    const g = ref.current
    if (!g || hop.current <= 0) return
    hop.current = Math.max(0, hop.current - dt * 1.6)
    g.position.y = hop.current > 0 ? Math.sin((1 - hop.current) * Math.PI) * 0.45 : 0
    redraw(state, true)
  })

  return (
    <>
      {/* Faint warm fill at night: the lamp is behind the bunny from the spawn point, so its front would go almost black. */}
      {night && <pointLight position={[0.5, 1.1, 0.8]} color="#FFD9B8" intensity={1.6} distance={2.2} decay={2} />}
      <Hotspot
        label="Louis"
        position={[-0.3, 0.04, -0.1]}
        rotation={[0, 0.7, 0]}
        labelOffset={[0, 0.9, 0]}
        onActivate={() => {
          hop.current = 1
          invalidate()
        }}
      >
        <group scale={0.8}>
          <group ref={ref}>
            <ClaySphere color={clay.bunny} radius={0.3} position={[0, 0.27, 0]} scale={[1, 0.85, 1.2]} />
            <ClaySphere color={clay.bunny} radius={0.22} position={[0, 0.55, 0.28]} />
            {[-0.09, 0.09].map((x) => (
              <group key={x}>
                <Block size={[0.08, 0.3, 0.05]} position={[x, 0.82, 0.25]} rotation={[0, 0, x * 1.5]} color={clay.bunny} radius={0.025} />
                <Block size={[0.05, 0.2, 0.02]} position={[x, 0.82, 0.28]} rotation={[0, 0, x * 1.5]} color={clay.peach} radius={0.009} />
                <ClaySphere color={clay.ink} radius={0.025} position={[x * 0.8, 0.58, 0.48]} />
              </group>
            ))}
            <ClaySphere color={clay.bunnyLight} radius={0.09} position={[0, 0.25, -0.38]} />
          </group>
        </group>
      </Hotspot>
    </>
  )
}
