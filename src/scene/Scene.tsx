import { useRef } from 'react'
import { SoftShadows } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'
import { useStore } from '../store'
import { CameraRig } from './CameraRig'
import { Room } from './Room'
import { ClaySphere } from './primitives'

export function Scene() {
  const night = useStore((s) => s.night)
  return (
    <>
      <SoftShadows size={18} samples={12} focus={0.6} />
      <hemisphereLight args={[night ? '#5B6FB0' : '#DDEEFF', night ? '#2A2340' : '#F2C4A6', night ? 0.5 : 1.3]} />
      <directionalLight
        position={[7, 11, 5]}
        intensity={night ? 0.35 : 2.2}
        color={night ? '#9FB4FF' : '#FFF3E4'}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={7}
        shadow-camera-bottom={-7}
        shadow-camera-near={1}
        shadow-camera-far={30}
      />
      <Room />
      <Clouds night={night} />
      <CameraRig />
    </>
  )
}

const CLOUDS: { pos: [number, number, number]; scale: number; speed: number }[] = [
  { pos: [-9, 2, -9], scale: 1.4, speed: 0.4 },
  { pos: [7, -2.5, -8], scale: 1.0, speed: 0.55 },
  { pos: [-10, -3, 5], scale: 1.2, speed: 0.35 },
  { pos: [9, 4.5, -3], scale: 0.8, speed: 0.6 },
]

function Clouds({ night }: { night: boolean }) {
  return (
    <>
      {CLOUDS.map((c, i) => (
        <Cloud key={i} {...c} color={night ? '#8D97C9' : '#FFFFFF'} />
      ))}
    </>
  )
}

function Cloud({ pos, scale, speed, color }: { pos: [number, number, number]; scale: number; speed: number; color: string }) {
  const ref = useRef<Group>(null)
  useFrame((state) => {
    if (ref.current) ref.current.position.y = pos[1] + Math.sin(state.clock.elapsedTime * speed) * 0.3
  })
  return (
    <group ref={ref} position={pos} scale={scale}>
      <ClaySphere color={color} radius={0.9} />
      <ClaySphere color={color} radius={0.7} position={[1.0, -0.15, 0.1]} />
      <ClaySphere color={color} radius={0.6} position={[-0.95, -0.2, 0]} />
      <ClaySphere color={color} radius={0.5} position={[0.4, 0.55, -0.1]} />
    </group>
  )
}
