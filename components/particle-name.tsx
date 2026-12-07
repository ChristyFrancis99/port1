'use client'

import { useEffect, useRef } from 'react'

type Particle = {
  homeX: number
  homeY: number
  x: number
  y: number
  vx: number
  vy: number
}

const SAMPLE_STEP = 5
const PARTICLE_SIZE = 2.2
const DESKTOP_HOVER_RADIUS = 75
const MOBILE_HOVER_RADIUS = 32
const PUSH_STRENGTH = 9
const SPRING = 0.045
const DAMPING = 0.86
const REST_ALPHA = 0.16
const ACTIVE_ALPHA = 0.9

export function ParticleName({
  text,
  reducedMotion,
}: {
  text: string
  reducedMotion: boolean
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let particles: Particle[] = []
    let width = 0
    let height = 0
    let frame = 0
    let disposed = false
    const pointer = { x: -9999, y: -9999, active: false }

    const style = getComputedStyle(canvas)
    const color = style.color
    const fontFamily = getComputedStyle(document.body).fontFamily

    function buildParticles() {
      const rect = canvas!.getBoundingClientRect()
      width = rect.width
      height = rect.height
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas!.width = Math.round(width * dpr)
      canvas!.height = Math.round(height * dpr)
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)

      const off = document.createElement('canvas')
      off.width = Math.ceil(width)
      off.height = Math.ceil(height)
      const octx = off.getContext('2d', { willReadFrequently: true })
      if (!octx) return

      octx.font = `700 100px ${fontFamily}`
      const measured = octx.measureText(text).width || 1
      const fontSize = Math.min((width * 0.86 * 100) / measured, height * 0.62)
      octx.font = `700 ${fontSize}px ${fontFamily}`
      octx.textAlign = 'center'
      octx.textBaseline = 'middle'
      octx.fillStyle = '#fff'
      octx.fillText(text, width / 2, height / 2)

      const { data } = octx.getImageData(0, 0, off.width, off.height)
      const next: Particle[] = []
      for (let y = 0; y < off.height; y += SAMPLE_STEP) {
        for (let x = 0; x < off.width; x += SAMPLE_STEP) {
          if (data[(y * off.width + x) * 4 + 3] > 128) {
            next.push({ homeX: x, homeY: y, x, y, vx: 0, vy: 0 })
          }
        }
      }
      particles = next
    }

    function draw() {
      ctx!.clearRect(0, 0, width, height)
      ctx!.fillStyle = color
      for (const p of particles) {
        const offset = Math.abs(p.x - p.homeX) + Math.abs(p.y - p.homeY)
        ctx!.globalAlpha = Math.min(ACTIVE_ALPHA, REST_ALPHA + offset / 60)
        ctx!.fillRect(p.x, p.y, PARTICLE_SIZE, PARTICLE_SIZE)
      }
      ctx!.globalAlpha = 1
    }

    function step() {
      const hoverRadius = window.innerWidth <= 768 ? MOBILE_HOVER_RADIUS : DESKTOP_HOVER_RADIUS
      const radiusSq = hoverRadius * hoverRadius
      for (const p of particles) {
        if (pointer.active) {
          const dx = p.x - pointer.x
          const dy = p.y - pointer.y
          const distSq = dx * dx + dy * dy
          if (distSq < radiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq)
            const force = (1 - dist / hoverRadius) * PUSH_STRENGTH
            p.vx += (dx / dist) * force + (Math.random() - 0.5) * force * 0.6
            p.vy += (dy / dist) * force + (Math.random() - 0.5) * force * 0.6
          }
        }
        p.vx = (p.vx + (p.homeX - p.x) * SPRING) * DAMPING
        p.vy = (p.vy + (p.homeY - p.y) * SPRING) * DAMPING
        p.x += p.vx
        p.y += p.vy
      }
      draw()
      frame = requestAnimationFrame(step)
    }

    function onPointerMove(e: PointerEvent) {
      const rect = canvas!.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
      pointer.active = true
    }
    function onPointerLeave() {
      pointer.active = false
    }

    const resizeObserver = new ResizeObserver(() => {
      buildParticles()
      draw()
    })

    document.fonts.ready.then(() => {
      if (disposed) return
      buildParticles()
      draw()
      resizeObserver.observe(canvas)
      if (!reducedMotion) {
        window.addEventListener('pointermove', onPointerMove, { passive: true })
        document.documentElement.addEventListener('pointerleave', onPointerLeave)
        frame = requestAnimationFrame(step)
      }
    })

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [text, reducedMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full text-foreground"
    />
  )
}
