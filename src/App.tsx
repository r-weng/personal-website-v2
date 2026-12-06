import { Suspense, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Scene } from './scene/Scene'
import { useStore } from './store'
import { Nav } from './ui/Nav'
import { Panel } from './ui/Panel'
import { Hint } from './ui/Hint'
import { Loader } from './ui/Loader'
import { Fallback } from './ui/Fallback'

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

export default function App() {
  const night = useStore((s) => s.night)
  const close = useStore((s) => s.close)
  const [webgl] = useState(hasWebGL)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [close])

  if (!webgl) return <Fallback />

  return (
    <div className={`app${night ? ' is-night' : ''}`}>
      <h1 className="sr-only">Rui Weng — personal website</h1>
      <div className="stage" aria-hidden="true">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ fov: 55, near: 0.05, far: 120, position: [3, 1.65, 3.2] }}
          gl={{ alpha: true, antialias: true }}
          onPointerMissed={(e) => {
            if (e.type === 'click') close()
          }}
        >
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>
      <Nav />
      <Hint />
      <Panel />
      <Loader />
    </div>
  )
}
