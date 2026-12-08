'use client'

import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import {
  BallCollider,
  CuboidCollider,
  interactionGroups,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
  type RapierRigidBody,
} from '@react-three/rapier'
import { ATTACH_Y, BADGE_CONFIG } from '@/lib/badge-config'
import { useBadgeTextures } from './badge-textures'
import { IDCard } from './id-card'
import { Lanyard } from './lanyard'
import { useInteractionController } from './interaction-controller'

const { physics, card: cardSpec } = BADGE_CONFIG
/** Strap bodies and the card never need contacts with each other or anything else. */
const NO_CONTACTS = interactionGroups(0, [])

type CardPhysicsProps = {
  running: boolean
  reducedMotion: boolean
}

/**
 * Suspension rig: fixed anchor → rope → segment → rope → segment → rope → segment
 * → ball joint → card. Rope joints cap each segment's length (no stretch) while
 * allowing slack; the ball joint lets the card swing, sway and twist freely
 * about its clip.
 */
export function CardPhysics({ running, reducedMotion }: CardPhysicsProps) {
  const anchor = useRef<RapierRigidBody>(null!)
  const j1 = useRef<RapierRigidBody>(null!)
  const j2 = useRef<RapierRigidBody>(null!)
  const j3 = useRef<RapierRigidBody>(null!)
  const card = useRef<RapierRigidBody>(null!)

  const L = physics.segmentLength
  useRopeJoint(anchor, j1, [[0, 0, 0], [0, 0, 0], L])
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], L])
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], L])
  useSphericalJoint(j3, card, [
    [0, 0, 0],
    [0, ATTACH_Y, 0],
  ])

  // Visual nodes the ribbon is built through (interpolated render transforms).
  const anchorNode = useRef<THREE.Group>(null)
  const j1Node = useRef<THREE.Group>(null)
  const j2Node = useRef<THREE.Group>(null)
  const cardLeadIn = useRef<THREE.Group>(null)
  const cardAttach = useRef<THREE.Group>(null)
  const cardObject = useRef<THREE.Group>(null)
  const strapNodes = useMemo(
    () => [anchorNode, j1Node, j2Node, cardLeadIn, cardAttach],
    [],
  )

  // Keep the lanyard segments close to the fixed anchor at startup. Only the
  // card is lifted for the entrance drop; offsetting every segment as well
  // over-stretches all three rope constraints against the immovable anchor.
  const spawn = useMemo(() => {
    const angle = reducedMotion ? 0 : physics.entranceAngle
    const [ax, ay, az] = physics.anchor
    const dir = new THREE.Vector3(Math.sin(angle), -Math.cos(angle), 0)
    const dropOffset = reducedMotion ? 0 : 2.5
    const at = (distance: number, lift = 0) =>
      [ax + dir.x * distance, ay + dir.y * distance + lift, az] as [
        number,
        number,
        number,
      ]
    return {
      segments: [at(L), at(L * 2), at(L * 3)],
      card: at(L * 3 + ATTACH_Y, dropOffset),
      cardRotation: [0, reducedMotion ? 0 : -0.55, angle] as [
        number,
        number,
        number,
      ],
    }
    // Only the first mount pose matters; physics owns the transform afterwards.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const textures = useBadgeTextures()
  const handlers = useInteractionController(card, {
    enabled: running,
    reducedMotion,
  })

  const segmentBodyProps = {
    type: 'dynamic' as const,
    colliders: false as const,
    canSleep: false,
    linearDamping: physics.segmentLinearDamping,
    angularDamping: physics.segmentAngularDamping,
  }
  const cardThickness = cardSpec.depth + cardSpec.bevel * 2

  return (
    <>
      <group position={physics.anchor} ref={anchorNode} />
      <RigidBody ref={anchor} type="fixed" position={physics.anchor} />
      {[j1, j2, j3].map((ref, i) => (
        <RigidBody
          key={i}
          ref={ref}
          position={spawn.segments[i]}
          {...segmentBodyProps}
        >
          <BallCollider
            args={[0.05]}
            mass={physics.segmentMass}
            collisionGroups={NO_CONTACTS}
          />
          {i === 0 && <group ref={j1Node} />}
          {i === 1 && <group ref={j2Node} />}
        </RigidBody>
      ))}
      <RigidBody
        ref={card}
        type="dynamic"
        colliders={false}
        canSleep={false}
        position={spawn.card}
        rotation={spawn.cardRotation}
        linearDamping={physics.cardLinearDamping}
        angularDamping={physics.cardAngularDamping}
      >
        <CuboidCollider
          args={[cardSpec.width / 2, cardSpec.height / 2, cardThickness / 2]}
          mass={cardSpec.mass}
          collisionGroups={NO_CONTACTS}
        />
        <group ref={cardObject}>
          <IDCard front={textures.front} back={textures.back} {...handlers} />
          <group ref={cardLeadIn} position={[0, ATTACH_Y + 0.2, 0]} />
          <group ref={cardAttach} position={[0, ATTACH_Y, 0]} />
        </group>
      </RigidBody>
      <Lanyard nodes={strapNodes} card={cardObject} texture={textures.strap} />
    </>
  )
}
