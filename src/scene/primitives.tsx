import { RoundedBox } from '@react-three/drei'
import type { ThreeElements } from '@react-three/fiber'

type Vec3 = [number, number, number]

type BlockProps = {
  size: Vec3
  color: string
  radius?: number
  position?: Vec3
  rotation?: Vec3
  emissive?: string
  emissiveIntensity?: number
  /** Off for the walls/ceiling that would otherwise block the sun. */
  castShadow?: boolean
}

/** Rounded, matte "clay" box — the basic building block of the blockout. */
export function Block({ size, color, radius = 0.08, position, rotation, emissive, emissiveIntensity, castShadow = true }: BlockProps) {
  const r = Math.min(radius, Math.min(...size) / 2 - 0.001)
  return (
    <RoundedBox args={size} radius={Math.max(r, 0.001)} smoothness={4} position={position} rotation={rotation} castShadow={castShadow} receiveShadow>
      <meshStandardMaterial
        color={color}
        roughness={0.85}
        emissive={emissive ?? '#000000'}
        emissiveIntensity={emissiveIntensity ?? 0}
      />
    </RoundedBox>
  )
}

type MeshProps = Omit<ThreeElements['mesh'], 'args'> & { color: string }

export function ClayCylinder({ color, args, ...props }: MeshProps & { args: [number, number, number, number?] }) {
  return (
    <mesh castShadow receiveShadow {...props}>
      <cylinderGeometry args={[args[0], args[1], args[2], args[3] ?? 32]} />
      <meshStandardMaterial color={color} roughness={0.85} />
    </mesh>
  )
}

export function ClaySphere({ color, radius, ...props }: MeshProps & { radius: number }) {
  return (
    <mesh castShadow receiveShadow {...props}>
      <sphereGeometry args={[radius, 32, 24]} />
      <meshStandardMaterial color={color} roughness={0.85} />
    </mesh>
  )
}
