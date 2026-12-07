'use client'

import { useMemo } from 'react'
import * as THREE from 'three'
import { RoundedBox } from '@react-three/drei'
import { ATTACH_Y, SLOT_CENTER_Y } from '@/lib/badge-config'

/**
 * Split ring through the card slot → swivel → lobster-claw body → bail ring →
 * crimp end where the fabric strap is pressed in. All positions are card-local.
 */
export function MetalClip() {
  const steel = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#c9c8cf',
        metalness: 1,
        roughness: 0.28,
        envMapIntensity: 1.1,
      }),
    [],
  )
  const darkSteel = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#7d7b85',
        metalness: 1,
        roughness: 0.38,
      }),
    [],
  )

  const ringY = SLOT_CENTER_Y + 0.05
  const swivelY = SLOT_CENTER_Y + 0.17
  const clawY = SLOT_CENTER_Y + 0.3
  const bailY = SLOT_CENTER_Y + 0.43
  const crimpY = ATTACH_Y - 0.04

  return (
    <group>
      {/* Split ring threads through the slot, so it sits in the card's YZ plane. */}
      <mesh
        position={[0, ringY, 0]}
        rotation={[0, Math.PI / 2, 0]}
        material={steel}
        castShadow
      >
        <torusGeometry args={[0.072, 0.011, 12, 40]} />
      </mesh>
      <mesh position={[0, swivelY, 0]} material={darkSteel} castShadow>
        <cylinderGeometry args={[0.022, 0.026, 0.07, 20]} />
      </mesh>
      <mesh position={[0, clawY, 0]} material={steel} castShadow>
        <capsuleGeometry args={[0.034, 0.1, 6, 18]} />
      </mesh>
      <mesh position={[0.026, clawY + 0.01, 0]} material={darkSteel}>
        <boxGeometry args={[0.012, 0.07, 0.02]} />
      </mesh>
      <mesh position={[0, bailY, 0]} material={steel} castShadow>
        <torusGeometry args={[0.04, 0.009, 10, 32]} />
      </mesh>
      <RoundedBox
        args={[0.13, 0.08, 0.035]}
        radius={0.012}
        smoothness={3}
        position={[0, crimpY, 0]}
        material={steel}
        castShadow
      />
    </group>
  )
}
