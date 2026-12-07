'use client'

import { Environment, Lightformer } from '@react-three/drei'
import { BADGE_CONFIG } from '@/lib/badge-config'

const { lighting } = BADGE_CONFIG

/**
 * Studio rig: a soft front key for print legibility, a cool low fill, and a
 * magenta rim from behind that only catches the bevels, strap and metal.
 * Reflections come from local light-formers, so no HDR file is downloaded.
 */
export function LightingSetup() {
  return (
    <>
      <ambientLight intensity={0.12} />
      <directionalLight
        position={[2.5, 3, 6]}
        intensity={lighting.key}
        color="#fffaf5"
      />
      <directionalLight
        position={[-4, -2, 3]}
        intensity={lighting.fill}
        color="#c9d4ff"
      />
      <spotLight
        position={[-3.5, 2.5, -4]}
        angle={0.6}
        penumbra={1}
        intensity={lighting.rim}
        color="#e0459a"
      />
      <spotLight
        position={[4, 1, -3]}
        angle={0.5}
        penumbra={1}
        intensity={lighting.rim * 0.4}
        color="#b24bd6"
      />
      <Environment resolution={256} environmentIntensity={lighting.environment}>
        <Lightformer
          form="rect"
          intensity={2.2}
          position={[0, 2, 8]}
          scale={[10, 4, 1]}
          color="#ffffff"
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          position={[6, 0, 3]}
          rotation-y={-Math.PI / 2.5}
          scale={[6, 10, 1]}
          color="#e7e5ee"
        />
        <Lightformer
          form="rect"
          intensity={3}
          position={[-6, 1, -4]}
          rotation-y={Math.PI / 3}
          scale={[3, 10, 1]}
          color="#e0459a"
        />
        <Lightformer
          form="ring"
          intensity={0.6}
          position={[0, -6, 2]}
          scale={4}
          color="#6b6880"
        />
      </Environment>
    </>
  )
}
