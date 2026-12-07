'use client'

import { Suspense, useEffect, useState, useSyncExternalStore } from 'react'
import * as THREE from 'three'
import { Canvas, useThree } from '@react-three/fiber'
import { Physics } from '@react-three/rapier'
import { BADGE_CONFIG } from '@/lib/badge-config'
import { CardPhysics } from './card-physics'
import { LightingSetup } from './lighting-setup'

const { camera, physics } = BADGE_CONFIG

function subscribeVisibility(cb: () => void) {
  document.addEventListener('visibilitychange', cb)
  return () => document.removeEventListener('visibilitychange', cb)
}
const getVisible = () => document.visibilityState === 'visible'

/** Pulls the camera back on narrow viewports so the full card always fits. */
function ResponsiveCamera() {
  const cam = useThree((s) => s.camera) as THREE.PerspectiveCamera
  const aspect = useThree((s) => s.size.width / s.size.height)
  useEffect(() => {
    const t = THREE.MathUtils.clamp((0.9 - aspect) / 0.4, 0, 1)
    cam.position.z = THREE.MathUtils.lerp(
      camera.position[2],
      camera.narrowAspectZ,
      t,
    )
    cam.updateProjectionMatrix()
  }, [aspect, cam])
  return null
}

type IDCardSceneProps = {
  /** Physics stays frozen in the entrance pose until the intro releases it. */
  released: boolean
  reducedMotion: boolean
}

export default function IDCardScene({
  released,
  reducedMotion,
}: IDCardSceneProps) {
  const visible = useSyncExternalStore(subscribeVisibility, getVisible, () => true)
  const [lowPower] = useState(
    () =>
      window.matchMedia('(pointer: coarse)').matches ||
      (navigator.hardwareConcurrency ?? 8) <= 4,
  )
  // Pausing while hidden means returning to the tab never replays a giant time step.
  const running = released && visible

  return (
    <Canvas
      camera={{ position: camera.position, fov: camera.fov, near: 0.1, far: 100 }}
      dpr={lowPower ? [1, 1.5] : [1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.05
      }}
      style={{ touchAction: 'pan-y' }}
      aria-hidden="true"
    >
      <ResponsiveCamera />
      <LightingSetup />
      <Suspense fallback={null}>
        <Physics
          gravity={[0, physics.gravity, 0]}
          timeStep={1 / 60}
          interpolate
          paused={!running}
          updatePriority={-50}
        >
          <CardPhysics running={running} reducedMotion={reducedMotion} />
        </Physics>
      </Suspense>
    </Canvas>
  )
}
