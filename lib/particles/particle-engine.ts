import { type Frame, sampleImage } from './image-sampler'

const SHADE_BUCKETS = 16
const SPRING = 0.05
const DAMPING = 0.85
const ASSEMBLY_DURATION = 1100
const SCATTER_RECOVERY = 900
const TAU = Math.PI * 2

export interface EngineOptions {
  reducedMotion: boolean
  interactionTarget?: HTMLElement
  deferAssembly?: boolean
  onCountChange?: (count: number) => void
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

export const DESKTOP_DOT_COUNT = 9000
export const MOBILE_DOT_COUNT = 4000

export const DESKTOP_DOT_SIZE = 1
export const MOBILE_DOT_SIZE = 1.1

function isMobileViewport() {
  return window.matchMedia('(max-width: 768px)').matches
}

function getDotCount() {
  return isMobileViewport() ? MOBILE_DOT_COUNT : DESKTOP_DOT_COUNT
}

function getDotSize() {
  return isMobileViewport() ? MOBILE_DOT_SIZE : DESKTOP_DOT_SIZE
}

/**
 * Interactive particle portrait renderer adapted from the standalone portrait engine
 * to run inside a scrolling portfolio section with canvas-local coordinates.
 */
export class ParticleEngine {
  private readonly canvas: HTMLCanvasElement
  private readonly ctx: CanvasRenderingContext2D
  private readonly interactionTarget: HTMLElement
  private readonly onCountChange?: (count: number) => void

  private reducedMotion: boolean
  private dpr = 1
  private viewWidth = 0
  private viewHeight = 0

  private count = 0
  private targetDotCount = DESKTOP_DOT_COUNT
  private x: Float32Array = new Float32Array(0)
  private y: Float32Array = new Float32Array(0)
  private vx: Float32Array = new Float32Array(0)
  private vy: Float32Array = new Float32Array(0)
  private tx: Float32Array = new Float32Array(0)
  private ty: Float32Array = new Float32Array(0)
  private size: Float32Array = new Float32Array(0)
  private phase: Float32Array = new Float32Array(0)
  private delay: Float32Array = new Float32Array(0)
  private order = new Uint32Array(0)
  private bucketStart = new Uint32Array(SHADE_BUCKETS + 1)
  private bucketStyles: string[] = []

  private image: HTMLImageElement | null = null
  private frame: Frame | null = null
  private usedGap = 3.5
  private sizeScale = 1
  private interactive = true
  private active = true
  private hasRevealed: boolean

  private pointerX = 0
  private pointerY = 0
  private lastClientX = 0
  private lastClientY = 0
  private pointerActive = false

  private assemblyStart = 0
  private assemblyEnd = 0
  private scatterTime = -Infinity
  private lastTime = 0
  private rafId = 0
  private destroyed = false

  constructor(canvas: HTMLCanvasElement, options: EngineOptions) {
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) throw new Error('Canvas 2D context is unavailable in this browser.')
    this.canvas = canvas
    this.ctx = ctx
    this.reducedMotion = options.reducedMotion
    this.interactionTarget = options.interactionTarget ?? canvas
    this.onCountChange = options.onCountChange
    this.hasRevealed = !options.deferAssembly

    for (let b = 0; b < SHADE_BUCKETS; b++) {
      const level = (b + 0.5) / SHADE_BUCKETS
      const c = Math.round(72 + 183 * level)
      const alpha = (0.32 + 0.68 * level).toFixed(3)
      this.bucketStyles.push(`rgba(${c}, ${c}, ${Math.min(255, c + 5)}, ${alpha})`)
    }

    this.resize()
    window.addEventListener('resize', this.resize)
    window.addEventListener('scroll', this.handleScroll, { passive: true })
    window.addEventListener('pointermove', this.handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', this.handlePointerMove, { passive: true })
    window.addEventListener('pointerup', this.handlePointerUp, { passive: true })
    window.addEventListener('pointercancel', this.handlePointerLeave, { passive: true })
    document.documentElement.addEventListener('pointerleave', this.handlePointerLeave)
    window.addEventListener('blur', this.handlePointerLeave)
    this.interactionTarget.addEventListener('click', this.handleClick)

    this.lastTime = performance.now()
    if (!this.reducedMotion && this.active) {
      this.rafId = requestAnimationFrame(this.tick)
    }
  }

  setImage(image: HTMLImageElement) {
    const isFirst = this.image === null
    this.image = image
    this.rebuild(isFirst || !this.hasRevealed ? 'assemble' : 'morph')
  }

  setFrame(frame: Frame) {
    const prev = this.frame
    if (
      prev &&
      Math.abs(prev.x - frame.x) < 0.5 &&
      Math.abs(prev.y - frame.y) < 0.5 &&
      Math.abs(prev.width - frame.width) < 0.5 &&
      Math.abs(prev.height - frame.height) < 0.5
    ) {
      return
    }

    if (prev) {
      const sameSize =
        Math.abs(prev.width - frame.width) < 0.5 &&
        Math.abs(prev.height - frame.height) < 0.5

      // During scroll, translate current particles and their targets instead of
      // rebuilding/resampling the portrait on every scroll event.
      if (sameSize && this.count > 0) {
        const dx = frame.x - prev.x
        const dy = frame.y - prev.y
        this.frame = frame
        for (let i = 0; i < this.count; i++) {
          this.tx[i] += dx
          this.ty[i] += dy
          this.x[i] += dx
          this.y[i] += dy
        }
        return
      }
    }

    this.frame = frame
    this.rebuild(this.count === 0 || !this.hasRevealed ? 'assemble' : 'morph')
  }

  setInteractive(enabled: boolean) {
    this.interactive = enabled
  }

  setActive(active: boolean) {
    if (this.destroyed || this.active === active) return
    this.active = active
    if (active) {
      this.lastTime = performance.now()
      if (this.reducedMotion) {
        this.draw()
      } else if (this.rafId === 0) {
        this.rafId = requestAnimationFrame(this.tick)
      }
    } else if (this.rafId !== 0) {
      cancelAnimationFrame(this.rafId)
      this.rafId = 0
    }
  }

  reveal() {
    if (this.destroyed || this.hasRevealed) return
    this.hasRevealed = true
    if (this.count > 0) {
      this.scatterToStart(performance.now())
      if (this.reducedMotion) {
        this.draw()
      } else if (this.active && this.rafId === 0) {
        this.lastTime = performance.now()
        this.rafId = requestAnimationFrame(this.tick)
      }
    }
  }

  setReducedMotion(reducedMotion: boolean) {
    if (this.destroyed || this.reducedMotion === reducedMotion) return
    this.reducedMotion = reducedMotion
    if (reducedMotion) {
      if (this.rafId !== 0) {
        cancelAnimationFrame(this.rafId)
        this.rafId = 0
      }
      if (this.count > 0) {
        this.x.set(this.tx)
        this.y.set(this.ty)
        this.vx.fill(0)
        this.vy.fill(0)
        this.assemblyEnd = performance.now()
        this.draw()
      }
    } else if (this.active && this.rafId === 0) {
      this.lastTime = performance.now()
      this.rafId = requestAnimationFrame(this.tick)
    }
  }

  replay() {
    this.hasRevealed = true
    this.scatterToStart(performance.now())
    if (this.reducedMotion) this.draw()
  }

  scatter(px: number, py: number) {
    if (this.reducedMotion || !this.frame || this.count === 0) return
    const reach = Math.max(this.frame.width, this.frame.height) * 0.9
    for (let i = 0; i < this.count; i++) {
      const dx = this.x[i] - px
      const dy = this.y[i] - py
      const d = Math.sqrt(dx * dx + dy * dy) || 1
      const falloff = Math.max(0, 1 - d / reach)
      const impulse = (5 + Math.random() * 11) * (0.3 + falloff)
      this.vx[i] += (dx / d) * impulse + (Math.random() - 0.5) * 3
      this.vy[i] += (dy / d) * impulse + (Math.random() - 0.5) * 3
    }
    this.scatterTime = performance.now()
  }

  destroy() {
    this.destroyed = true
    if (this.rafId !== 0) {
      cancelAnimationFrame(this.rafId)
      this.rafId = 0
    }
    window.removeEventListener('resize', this.resize)
    window.removeEventListener('scroll', this.handleScroll)
    window.removeEventListener('pointermove', this.handlePointerMove)
    window.removeEventListener('pointerdown', this.handlePointerMove)
    window.removeEventListener('pointerup', this.handlePointerUp)
    window.removeEventListener('pointercancel', this.handlePointerLeave)
    document.documentElement.removeEventListener('pointerleave', this.handlePointerLeave)
    window.removeEventListener('blur', this.handlePointerLeave)
    this.interactionTarget.removeEventListener('click', this.handleClick)
    this.image = null
    this.count = 0
    this.canvas.width = 0
    this.canvas.height = 0
  }

  resize = () => {
    const rect = this.canvas.getBoundingClientRect()
    if (rect.width <= 0 || rect.height <= 0) return

    const nextDotCount = getDotCount()
    const countChanged = this.image !== null && this.frame !== null && nextDotCount !== this.targetDotCount

    this.dpr = Math.min(window.devicePixelRatio || 1, 2)
    this.viewWidth = rect.width
    this.viewHeight = rect.height
    this.canvas.width = Math.round(this.viewWidth * this.dpr)
    this.canvas.height = Math.round(this.viewHeight * this.dpr)
    this.sizeScale = getDotSize()

    if (countChanged) {
      this.rebuild(this.hasRevealed ? 'morph' : 'assemble')
    } else if (this.reducedMotion && this.count > 0) {
      this.draw()
    }
  }

  private handlePointerMove = (event: PointerEvent) => {
    this.lastClientX = event.clientX
    this.lastClientY = event.clientY
    const rect = this.canvas.getBoundingClientRect()
    this.pointerX = event.clientX - rect.left
    this.pointerY = event.clientY - rect.top
    this.pointerActive = true
  }

  private handleScroll = () => {
    if (!this.pointerActive) return
    const rect = this.canvas.getBoundingClientRect()
    this.pointerX = this.lastClientX - rect.left
    this.pointerY = this.lastClientY - rect.top
  }

  private handlePointerUp = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') this.pointerActive = false
  }

  private handlePointerLeave = () => {
    this.pointerActive = false
  }

  private handleClick = (event: MouseEvent) => {
    const rect = this.canvas.getBoundingClientRect()
    this.scatter(event.clientX - rect.left, event.clientY - rect.top)
  }

  private rebuild(mode: 'assemble' | 'morph') {
    if (!this.image || !this.frame) return

    this.targetDotCount = getDotCount()
    const sampled = sampleImage(this.image, this.frame, this.targetDotCount)
    const n = sampled.count
    const oldX = this.x
    const oldY = this.y
    const oldCount = this.count

    this.count = n
    this.usedGap = sampled.gap
    this.tx = sampled.tx
    this.ty = sampled.ty
    this.x = new Float32Array(n)
    this.y = new Float32Array(n)
    this.vx = new Float32Array(n)
    this.vy = new Float32Array(n)
    this.size = new Float32Array(n)
    this.phase = new Float32Array(n)
    this.delay = new Float32Array(n)

    const counts = new Uint32Array(SHADE_BUCKETS)
    const bucketOf = new Uint8Array(n)
    for (let i = 0; i < n; i++) {
      const shade = sampled.shade[i]
      const bucket = Math.min(SHADE_BUCKETS - 1, Math.floor(shade * SHADE_BUCKETS))
      bucketOf[i] = bucket
      counts[bucket]++
      this.size[i] = sampled.gap * 0.62 * (0.45 + 0.55 * shade)
      this.phase[i] = Math.random() * TAU
    }

    this.bucketStart = new Uint32Array(SHADE_BUCKETS + 1)
    for (let b = 0; b < SHADE_BUCKETS; b++) this.bucketStart[b + 1] = this.bucketStart[b] + counts[b]
    const cursor = this.bucketStart.slice(0, SHADE_BUCKETS)
    this.order = new Uint32Array(n)
    for (let i = 0; i < n; i++) this.order[cursor[bucketOf[i]]++] = i

    const now = performance.now()
    if (mode === 'morph' && oldCount > 0 && !this.reducedMotion) {
      for (let i = 0; i < n; i++) {
        const source = Math.floor(Math.random() * oldCount)
        this.x[i] = oldX[source]
        this.y[i] = oldY[source]
      }
      this.assemblyEnd = now
    } else if (mode === 'morph' || this.reducedMotion) {
      this.x.set(this.tx)
      this.y.set(this.ty)
      this.assemblyEnd = now
    } else {
      this.scatterToStart(now)
    }

    if (this.reducedMotion || !this.active) {
      this.draw()
    }

    this.onCountChange?.(n)
  }

  private scatterToStart(now: number) {
    if (!this.frame) return
    if (this.reducedMotion) {
      this.x.set(this.tx)
      this.y.set(this.ty)
      this.vx.fill(0)
      this.vy.fill(0)
      this.assemblyEnd = now
      return
    }
    // Scatter across the full viewport, not just around the portrait frame.
    const cx = this.viewWidth / 2
    const cy = this.viewHeight / 2
    const radius = Math.hypot(this.viewWidth, this.viewHeight) * 0.58
    let maxDelay = 0
    for (let i = 0; i < this.count; i++) {
      const angle = Math.random() * TAU
      const r = radius * (0.5 + Math.random() * 0.9)
      this.x[i] = cx + Math.cos(angle) * r
      this.y[i] = cy + Math.sin(angle) * r
      this.vx[i] = 0
      this.vy[i] = 0
      const vertical = Math.max(0, Math.min(1, this.ty[i] / Math.max(1, this.viewHeight)))
      const d = Math.random() * 450 + vertical * 450
      this.delay[i] = d
      if (d > maxDelay) maxDelay = d
    }
    this.assemblyStart = now
    this.assemblyEnd = now + maxDelay + ASSEMBLY_DURATION
  }

  private tick = (now: number) => {
    if (this.destroyed || !this.active || this.reducedMotion) {
      this.rafId = 0
      return
    }
    const dt = Math.min(2, (now - this.lastTime) / 16.667)
    this.lastTime = now
    if (this.hasRevealed) {
      this.step(now, dt)
      this.draw()
    }
    this.rafId = requestAnimationFrame(this.tick)
  }

  private step(now: number, dt: number) {
    const n = this.count
    if (n === 0) return

    const assembling = now < this.assemblyEnd
    const elapsed = now - this.assemblyStart
    const recovery = Math.min(1, (now - this.scatterTime) / SCATTER_RECOVERY)
    const springScale = 0.06 + 0.94 * easeInOutCubic(recovery)
    const damping = Math.pow(DAMPING, dt)
    const idle = !this.reducedMotion
    const idleAmp = this.usedGap * 0.14
    const tA = now * 0.0011
    const tB = now * 0.0008

    const usePointer = this.interactive && this.pointerActive && this.frame !== null
    const radius = this.frame ? Math.min(150, Math.max(64, this.frame.width * 0.16)) : 100
    const radiusSq = radius * radius
    const strength = this.reducedMotion ? 1.2 : 2.6
    const px = this.pointerX
    const py = this.pointerY

    const { x, y, vx, vy, tx, ty, phase, delay } = this

    for (let i = 0; i < n; i++) {
      let k = SPRING * springScale
      if (assembling) {
        const progress = (elapsed - delay[i]) / ASSEMBLY_DURATION
        if (progress <= 0) k = 0.0006
        else if (progress < 1) k *= 0.08 + 0.92 * easeInOutCubic(progress)
      }

      let targetX = tx[i]
      let targetY = ty[i]
      if (idle) {
        const p = phase[i]
        targetX += Math.sin(tA + p) * idleAmp
        targetY += Math.cos(tB + p * 1.3) * idleAmp
      }

      let ax = (targetX - x[i]) * k
      let ay = (targetY - y[i]) * k

      if (usePointer) {
        const dx = x[i] - px
        const dy = y[i] - py
        const distSq = dx * dx + dy * dy
        if (distSq < radiusSq && distSq > 0.01) {
          const d = Math.sqrt(distSq)
          const falloff = 1 - d / radius
          const force = falloff * falloff * strength
          ax += (dx / d) * force
          ay += (dy / d) * force
        }
      }

      vx[i] = (vx[i] + ax * dt) * damping
      vy[i] = (vy[i] + ay * dt) * damping
      x[i] += vx[i] * dt
      y[i] += vy[i] * dt
    }
  }

  private draw() {
    const { ctx, dpr } = this
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, this.viewWidth, this.viewHeight)
    if (this.count === 0) return

    const scale = this.sizeScale
    const pixelThreshold = 1.8 / dpr
    const { x, y, size, order, bucketStart } = this

    for (let b = 0; b < SHADE_BUCKETS; b++) {
      const start = bucketStart[b]
      const end = bucketStart[b + 1]
      if (start === end) continue
      ctx.fillStyle = this.bucketStyles[b]
      ctx.beginPath()
      for (let j = start; j < end; j++) {
        const i = order[j]
        const s = size[i] * scale
        if (s < pixelThreshold * 1.6) {
          ctx.rect(x[i] - s / 2, y[i] - s / 2, s, s)
        } else {
          const r = s / 2
          ctx.moveTo(x[i] + r, y[i])
          ctx.arc(x[i], y[i], r, 0, TAU)
        }
      }
      ctx.fill()
    }
  }
}
