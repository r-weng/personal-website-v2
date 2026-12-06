import { useMemo } from 'react'
import { Billboard } from '@react-three/drei'
import { BackSide, Color } from 'three'
import { useStore } from '../store'

/*
 * Sky outside the bedroom, seen only through the window opening.
 * It sits far from the room (well past the back wall), so the sun barely shifts against the window frame
 * as the camera moves (parallax), which makes it read as distant.
 */

const SKY = {
  day: { top: '#7DB8EC', horizon: '#E3F1FC' },
  night: { top: '#121735', horizon: '#3B3F6E' },
}

/** Where the sun (or moon) hangs: far out past the back wall, centred in the window's left pane from the spawn point. */
const SUN_POS: [number, number, number] = [-45.7, 13.5, -64]

const vertexShader = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragmentShader = /* glsl */ `
  uniform vec3 top;
  uniform vec3 horizon;
  varying vec3 vDir;
  void main() {
    // Lighter toward the horizon, deeper overhead: atmospheric depth.
    float t = clamp(vDir.y * 1.8 + 0.15, 0.0, 1.0);
    gl_FragColor = vec4(mix(horizon, top, t), 1.0);
    #include <colorspace_fragment>
  }
`

export function Sky() {
  const night = useStore((s) => s.night)
  const colors = night ? SKY.night : SKY.day
  const uniforms = useMemo(() => ({ top: { value: new Color() }, horizon: { value: new Color() } }), [])
  uniforms.top.value.set(colors.top)
  uniforms.horizon.value.set(colors.horizon)

  return (
    <>
      <mesh>
        <sphereGeometry args={[95, 32, 16]} />
        <shaderMaterial
          side={BackSide}
          depthWrite={false}
          toneMapped={false}
          uniforms={uniforms}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
        />
      </mesh>
      <Billboard position={SUN_POS}>
        {/* Small and flat: at this distance the sun (or moon) is a tiny disc that barely shifts as you move. */}
        <mesh>
          <circleGeometry args={[1.9, 48]} />
          <meshBasicMaterial color={night ? '#F4F1E6' : '#FFEFA8'} toneMapped={false} />
        </mesh>
      </Billboard>
    </>
  )
}
