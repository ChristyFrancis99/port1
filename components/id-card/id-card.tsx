'use client'

import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import type { ThreeEvent } from '@react-three/fiber'
import {
  createCardBodyGeometry,
  createCardPrintGeometry,
  PRINT_OFFSET,
} from './card-geometry'
import { MetalClip } from './metal-clip'

type IDCardProps = {
  front: THREE.Texture
  back: THREE.Texture
  onPointerDown?: (e: ThreeEvent<PointerEvent>) => void
  onPointerOver?: () => void
  onPointerOut?: () => void
}

export function IDCard({
  front,
  back,
  onPointerDown,
  onPointerOver,
  onPointerOut,
}: IDCardProps) {
  const bodyGeometry = useMemo(createCardBodyGeometry, [])
  const printGeometry = useMemo(createCardPrintGeometry, [])

  const materials = useMemo(() => {
    // Laminated PVC: satin clear-coat over a slightly rough print.
    const laminate = {
      roughness: 0.52,
      metalness: 0,
      clearcoat: 0.55,
      clearcoatRoughness: 0.32,
      envMapIntensity: 0.8,
    }
    return {
      core: new THREE.MeshPhysicalMaterial({
        color: '#e4e3e8',
        roughness: 0.4,
        clearcoat: 0.4,
        clearcoatRoughness: 0.35,
      }),
      front: new THREE.MeshPhysicalMaterial({ map: front, ...laminate }),
      back: new THREE.MeshPhysicalMaterial({ map: back, ...laminate }),
    }
  }, [front, back])

  useEffect(
    () => () => {
      bodyGeometry.dispose()
      printGeometry.dispose()
      Object.values(materials).forEach((m) => m.dispose())
    },
    [bodyGeometry, printGeometry, materials],
  )

  return (
    <group
      onPointerDown={onPointerDown}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
    >
      <mesh geometry={bodyGeometry} material={materials.core} castShadow />
      <mesh
        geometry={printGeometry}
        material={materials.front}
        position={[0, 0, PRINT_OFFSET]}
      />
      <mesh
        geometry={printGeometry}
        material={materials.back}
        position={[0, 0, -PRINT_OFFSET]}
        rotation={[0, Math.PI, 0]}
      />
      <MetalClip />
    </group>
  )
}
