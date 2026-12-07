'use client'

import { useCallback, useEffect, useMemo, useRef, type RefObject } from 'react'
import * as THREE from 'three'
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import type { RapierRigidBody } from '@react-three/rapier'
import { BADGE_CONFIG } from '@/lib/badge-config'

const { interaction, physics } = BADGE_CONFIG

type DragState = {
  pointerId: number
  /** Grab point in card-local space, so it rotates with the card. */
  localGrab: THREE.Vector3
  planeZ: number
  downX: number
  downY: number
  downTime: number
}

function wrapAngle(a: number) {
  return Math.atan2(Math.sin(a), Math.cos(a))
}

function clampVector(
  v: { x: number; y: number; z: number },
  max: number,
): { x: number; y: number; z: number } | null {
  const len = Math.hypot(v.x, v.y, v.z)
  if (len <= max) return null
  const s = max / len
  return { x: v.x * s, y: v.y * s, z: v.z * s }
}

/**
 * Drives all user input through forces on the simulated card — nothing here sets
 * the card's transform directly, so gravity, joints and damping stay in charge.
 */
export function useInteractionController(
  card: RefObject<RapierRigidBody | null>,
  { enabled, reducedMotion }: { enabled: boolean; reducedMotion: boolean },
) {
  const { camera, gl } = useThree()
  const drag = useRef<DragState | null>(null)
  const pointer = useRef({ raw: new THREE.Vector2(), smooth: new THREE.Vector2(), prev: new THREE.Vector2(), seen: false })

  const scratch = useMemo(
    () => ({
      raycaster: new THREE.Raycaster(),
      plane: new THREE.Plane(new THREE.Vector3(0, 0, 1), 0),
      target: new THREE.Vector3(),
      pos: new THREE.Vector3(),
      quat: new THREE.Quaternion(),
      grab: new THREE.Vector3(),
      r: new THREE.Vector3(),
      linvel: new THREE.Vector3(),
      angvel: new THREE.Vector3(),
      pointVel: new THREE.Vector3(),
      impulse: new THREE.Vector3(),
      forward: new THREE.Vector3(),
    }),
    [],
  )

  /** Yaw the card should face: 0 = front to camera, π = back to camera. */
  const flip = useRef({ targetYaw: 0, settle: 0, pendingSpin: 0 })

  const release = useCallback(
    (e?: Event) => {
      const active = drag.current
      if (!active) return
      if (gl.domElement.hasPointerCapture(active.pointerId)) {
        gl.domElement.releasePointerCapture(active.pointerId)
      }
      drag.current = null
      document.body.style.cursor = ''

      if (e instanceof PointerEvent && e.type === 'pointerup') {
        const moved = Math.hypot(e.clientX - active.downX, e.clientY - active.downY)
        const held = performance.now() - active.downTime
        if (
          moved <= interaction.clickMaxDistancePx &&
          held <= interaction.clickMaxDurationMs
        ) {
          const f = flip.current
          f.targetYaw = f.targetYaw === 0 ? Math.PI : 0
          f.settle = interaction.flipSettleTime
          // Alternate spin direction so the strap doesn't wind up indefinitely.
          f.pendingSpin = f.targetYaw === Math.PI ? 1 : -1
        }
      }
    },
    [gl],
  )

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.raw.set(
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1,
      )
      if (!pointer.current.seen) {
        pointer.current.smooth.copy(pointer.current.raw)
        pointer.current.prev.copy(pointer.current.raw)
        pointer.current.seen = true
      }
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerup', release)
    window.addEventListener('pointercancel', release)
    window.addEventListener('blur', release)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', release)
      window.removeEventListener('pointercancel', release)
      window.removeEventListener('blur', release)
      release()
    }
  }, [release])

  const onPointerDown = useCallback(
    (e: ThreeEvent<PointerEvent>) => {
      const body = card.current
      if (!body || !enabled) return
      e.stopPropagation()
      const t = body.translation()
      const r = body.rotation()
      scratch.quat.set(r.x, r.y, r.z, r.w).invert()
      const localGrab = e.point
        .clone()
        .sub(scratch.pos.set(t.x, t.y, t.z))
        .applyQuaternion(scratch.quat)
      drag.current = {
        pointerId: e.pointerId,
        localGrab,
        planeZ: e.point.z,
        downX: e.nativeEvent.clientX,
        downY: e.nativeEvent.clientY,
        downTime: performance.now(),
      }
      gl.domElement.setPointerCapture(e.pointerId)
      document.body.style.cursor = 'grabbing'
      body.wakeUp()
    },
    [card, enabled, gl, scratch],
  )

  const onPointerOver = useCallback(() => {
    if (!drag.current) document.body.style.cursor = 'grab'
  }, [])
  const onPointerOut = useCallback(() => {
    if (!drag.current) document.body.style.cursor = ''
  }, [])

  useFrame((state, rawDelta) => {
    const body = card.current
    if (!body || !enabled) return
    // Large gaps (tab switch, jank) must not turn into huge impulses.
    const dt = Math.min(rawDelta, 1 / 30)
    const s = scratch

    const t = body.translation()
    const r = body.rotation()
    const lv = body.linvel()
    const av = body.angvel()
    s.pos.set(t.x, t.y, t.z)
    s.quat.set(r.x, r.y, r.z, r.w)
    s.linvel.set(lv.x, lv.y, lv.z)
    s.angvel.set(av.x, av.y, av.z)

    const active = drag.current
    if (active) {
      // Temporary spring constraint between the grab point and the pointer ray.
      s.raycaster.setFromCamera(state.pointer, camera)
      s.plane.constant = -active.planeZ
      if (s.raycaster.ray.intersectPlane(s.plane, s.target)) {
        const { bounds } = interaction
        s.target.x = THREE.MathUtils.clamp(s.target.x, -bounds.x, bounds.x)
        s.target.y = THREE.MathUtils.clamp(s.target.y, bounds.yMin, bounds.yMax)

        s.grab.copy(active.localGrab).applyQuaternion(s.quat).add(s.pos)
        s.r.copy(s.grab).sub(s.pos)
        // Velocity of the grabbed point: v + ω × r
        s.pointVel.crossVectors(s.angvel, s.r).add(s.linvel)
        s.impulse
          .copy(s.target)
          .sub(s.grab)
          .multiplyScalar(interaction.dragStiffness)
          .sub(s.pointVel)
          .multiplyScalar(
            body.mass() * Math.min(1, interaction.dragResponse * dt),
          )
        const clamped = clampVector(s.impulse, interaction.maxDragImpulse)
        body.applyImpulseAtPoint(clamped ?? s.impulse, s.grab, true)
      }
    } else if (!reducedMotion && pointer.current.seen) {
      // Smoothed pointer velocity → gentle sway and twist, like air moving past.
      const p = pointer.current
      p.prev.copy(p.smooth)
      p.smooth.lerp(p.raw, 1 - Math.exp(-interaction.pointerSmoothing * dt))
      const vx = dt > 0 ? (p.smooth.x - p.prev.x) / dt : 0
      const push = THREE.MathUtils.clamp(
        vx * interaction.pointerSensitivity * 1.2 * dt,
        -0.06,
        0.06,
      )
      if (Math.abs(push) > 1e-5) {
        body.applyImpulse({ x: push, y: 0, z: -Math.abs(push) * 0.3 }, true)
        body.applyTorqueImpulse({ x: 0, y: push * 0.12, z: 0 }, true)
      }
    }

    // Torsional stiffness of the strap: unwinds the card towards its target face.
    const f = flip.current
    if (f.pendingSpin !== 0) {
      // Thin plate about its vertical axis: I = m·w²/12.
      const iy = (body.mass() * BADGE_CONFIG.card.width ** 2) / 12
      const spin = f.pendingSpin * interaction.flipSpin
      body.applyTorqueImpulse({ x: 0, y: (spin - s.angvel.y) * iy, z: 0 }, true)
      f.pendingSpin = 0
    }
    s.forward.set(0, 0, 1).applyQuaternion(s.quat)
    const yaw = Math.atan2(s.forward.x, s.forward.z)
    const yawError = wrapAngle(yaw - f.targetYaw)
    if (f.settle > 0) {
      f.settle = Math.max(0, f.settle - dt)
      // Once the spin has carried the card past halfway, a firmer spring
      // catches it on the new face instead of letting it drift back.
      const passedHalf = Math.abs(yawError) < Math.PI / 2
      if (passedHalf) {
        body.applyTorqueImpulse(
          { x: 0, y: -yawError * interaction.flipStiffness * dt, z: 0 },
          true,
        )
      }
    }
    body.applyTorqueImpulse(
      { x: 0, y: -yawError * physics.twistStiffness * dt * 0.1, z: 0 },
      true,
    )

    // Safety rails against numerical blow-ups.
    const lin = clampVector(body.linvel(), physics.maxLinearVelocity)
    if (lin) body.setLinvel(lin, true)
    const ang = clampVector(body.angvel(), physics.maxAngularVelocity)
    if (ang) body.setAngvel(ang, true)
  })

  return { onPointerDown, onPointerOver, onPointerOut }
}
