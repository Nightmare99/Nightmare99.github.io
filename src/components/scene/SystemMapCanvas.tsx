import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing'
import { SceneNodes } from './SceneNodes'
import { EdgeLines } from './EdgeLines'
import { PacketStream } from './PacketStream'
import { Starfield } from './Starfield'
import { CameraRig } from './CameraRig'

/**
 * Persistent full-viewport WebGL background: the "Live System Map".
 * Mounted once in App and fixed behind all DOM content; the camera
 * travels through it as the user scrolls (see CameraRig + scrollStore).
 */
export function SystemMapCanvas() {
  return (
    <div className="fixed inset-0 z-0" aria-hidden="true">
      <Canvas
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        dpr={[1, 1.75]}
        camera={{ fov: 50, near: 0.1, far: 200, position: [0, 0.6, 6] }}
        onCreated={({ scene }) => {
          scene.background = new THREE.Color('#05070A')
          scene.fog = new THREE.FogExp2('#05070A', 0.035)
        }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.35} />
          <directionalLight position={[6, 8, 4]} intensity={0.5} color="#7C9CFF" />

          <Starfield />
          <EdgeLines />
          <SceneNodes />
          <PacketStream />
          <CameraRig />

          <EffectComposer multisampling={0}>
            <Bloom
              intensity={0.85}
              luminanceThreshold={0.15}
              luminanceSmoothing={0.4}
              mipmapBlur
            />
            <Noise opacity={0.025} />
            <Vignette eskil={false} offset={0.15} darkness={0.9} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  )
}
