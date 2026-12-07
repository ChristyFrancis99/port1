'use client'

import { useEffect, useMemo, type RefObject } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { BADGE_CONFIG } from '@/lib/badge-config'

type LanyardProps = {
  /** Strap control points ordered from the fixed anchor down to the clip. */
  nodes: RefObject<THREE.Object3D | null>[]
  /** The card, used to roll the ribbon so it meets the clip edge-on. */
  card: RefObject<THREE.Object3D | null>
  texture: THREE.Texture
}

const { width, samples, printRepeatLength } = BADGE_CONFIG.strap

/**
 * Renders the simulated strap as a flat woven ribbon. The physics bodies only
 * provide control points; this builds a smooth Catmull-Rom curve through them and
 * rebuilds a two-vertex-wide strip along it every frame.
 */
export function Lanyard({ nodes, card, texture }: LanyardProps) {
  const { geometry, curve, scratch } = useMemo(() => {
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(samples * 2 * 3)
    const uvs = new Float32Array(samples * 2 * 2)
    const indices: number[] = []
    for (let i = 0; i < samples - 1; i++) {
      const a = i * 2
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2)
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2))
    geometry.setIndex(indices)

    const points = nodes.map(() => new THREE.Vector3())
    const curve = new THREE.CatmullRomCurve3(points, false, 'centripetal')
    return {
      geometry,
      curve,
      scratch: {
        point: new THREE.Vector3(),
        tangent: new THREE.Vector3(),
        side: new THREE.Vector3(),
        topSide: new THREE.Vector3(1, 0, 0),
        cardSide: new THREE.Vector3(),
        quat: new THREE.Quaternion(),
      },
    }
  }, [nodes])

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: texture,
        roughness: 0.85,
        metalness: 0,
        side: THREE.DoubleSide,
      }),
    [texture],
  )

  useEffect(
    () => () => {
      geometry.dispose()
      material.dispose()
    },
    [geometry, material],
  )

  useFrame(() => {
    const cardObject = card.current
    if (!cardObject) return
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i].current
      if (!node) return
      node.getWorldPosition(curve.points[i])
    }
    curve.updateArcLengths()
    const length = curve.getLength()

    const { point, tangent, side, topSide, cardSide, quat } = scratch
    cardObject.getWorldQuaternion(quat)
    cardSide.set(1, 0, 0).applyQuaternion(quat)
    // Keep the strap's roll continuous if the card flips to show its back.
    if (cardSide.dot(topSide) < 0) cardSide.negate()

    const pos = geometry.attributes.position as THREE.BufferAttribute
    const uv = geometry.attributes.uv as THREE.BufferAttribute

    for (let i = 0; i < samples; i++) {
      const t = i / (samples - 1)
      curve.getPointAt(t, point)
      curve.getTangentAt(t, tangent)
      // Fabric resists twisting near the anchor; the twist concentrates near the clip.
      const blend = t * t
      side.copy(topSide).lerp(cardSide, blend)
      side.addScaledVector(tangent, -side.dot(tangent)).normalize()
      const half = width / 2
      pos.setXYZ(
        i * 2,
        point.x - side.x * half,
        point.y - side.y * half,
        point.z - side.z * half,
      )
      pos.setXYZ(
        i * 2 + 1,
        point.x + side.x * half,
        point.y + side.y * half,
        point.z + side.z * half,
      )
      const v = (t * length) / printRepeatLength
      uv.setXY(i * 2, 0, v)
      uv.setXY(i * 2 + 1, 1, v)
    }
    pos.needsUpdate = true
    uv.needsUpdate = true
    geometry.computeVertexNormals()
    geometry.computeBoundingSphere()
  })

  return <mesh geometry={geometry} material={material} frustumCulled={false} />
}
