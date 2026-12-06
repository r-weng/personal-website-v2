import { SoftShadows } from '@react-three/drei'
import { useStore } from '../store'
import { CameraRig } from './CameraRig'
import { Room } from './Room'
import { Sky } from './Sky'

export function Scene() {
  const night = useStore((s) => s.night)
  return (
    <>
      <SoftShadows size={14} samples={20} focus={0.6} />
      <hemisphereLight args={[night ? '#5B6FB0' : '#DDEEFF', night ? '#4A3F5E' : '#F2C4A6', night ? 0.9 : 0.95]} />
      <directionalLight
        position={[7, 11, 5]}
        intensity={night ? 0.35 : 2.7}
        color={night ? '#9FB4FF' : '#FFF3E4'}
        castShadow
        // A 4096 map keeps shadow edges smooth; at 2048 they stair-step and curved surfaces speckle.
        shadow-mapSize={[4096, 4096]}
        // Almost no offset: a larger one lets light leak into inside corners (e.g. inside the bookshelf).
        shadow-bias={0}
        shadow-normalBias={0.002}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={7}
        shadow-camera-bottom={-7}
        shadow-camera-near={1}
        shadow-camera-far={30}
      />
      <Room />
      <Sky />
      <CameraRig />
    </>
  )
}
