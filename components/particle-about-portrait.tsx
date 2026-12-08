'use client'

import { useEffect, useRef } from 'react'

type Dot = {
  x: number
  y: number
  tx: number
  ty: number
  vx: number
  vy: number
  r: number
  shade: number
  phase: number
}

export function ParticleAboutPortrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const frame = frameRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !frame || !ctx) return

    let raf = 0
    let dots: Dot[] = []
    let width = 0
    let height = 0
    let dpr = 1
    let alive = true
    let imageReady = false
    let startTime = performance.now()
    let pointerX = -1000
    let pointerY = -1000
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const image = new Image()
    image.src = '/images/aboutme.png'

    const build = () => {
      if (!alive || !imageReady || !width || !height) return
      const sample = document.createElement('canvas')
      const sampleCtx = sample.getContext('2d', { willReadFrequently: true })
      if (!sampleCtx) return

      const scale = Math.min((width * 0.94) / image.naturalWidth, (height * 0.94) / image.naturalHeight)
      const iw = Math.max(1, Math.round(image.naturalWidth * scale))
      const ih = Math.max(1, Math.round(image.naturalHeight * scale))
      sample.width = iw
      sample.height = ih
      sampleCtx.clearRect(0, 0, iw, ih)
      sampleCtx.drawImage(image, 0, 0, iw, ih)

      let pixels: ImageData
      try {
        pixels = sampleCtx.getImageData(0, 0, iw, ih)
      } catch {
        return
      }

      // Detect and remove the connected background so the portrait doesn't become a rectangle of dots.
      const total = iw * ih
      const mask = new Uint8Array(total)
      const queue = new Uint32Array(total)
      const border = (p: number) => {
        const x = p % iw
        const y = Math.floor(p / iw)
        return x === 0 || y === 0 || x === iw - 1 || y === ih - 1
      }
      let br = 0, bg = 0, bb = 0, samples = 0
      for (let p = 0; p < total; p++) {
        if (!border(p)) continue
        const i = p * 4
        br += pixels.data[i]; bg += pixels.data[i + 1]; bb += pixels.data[i + 2]; samples++
      }
      br /= Math.max(1, samples); bg /= Math.max(1, samples); bb /= Math.max(1, samples)
      const distance = (p: number, r: number, g: number, b: number) => {
        const i = p * 4
        const dr = pixels.data[i] - r, dg = pixels.data[i + 1] - g, db = pixels.data[i + 2] - b
        return Math.sqrt(dr * dr + dg * dg + db * db)
      }
      let head = 0, tail = 0
      const seed = (p: number) => {
        if (mask[p] || pixels.data[p * 4 + 3] < 100) return
        if (distance(p, br, bg, bb) > 125) return
        mask[p] = 1; queue[tail++] = p
      }
      for (let x = 0; x < iw; x++) { seed(x); seed((ih - 1) * iw + x) }
      for (let y = 0; y < ih; y++) { seed(y * iw); seed(y * iw + iw - 1) }
      while (head < tail) {
        const p = queue[head++]
        const x = p % iw
        const i = p * 4
        const neighbors = [x > 0 ? p - 1 : -1, x < iw - 1 ? p + 1 : -1, p >= iw ? p - iw : -1, p < total - iw ? p + iw : -1]
        for (const q of neighbors) {
          if (q < 0 || mask[q] || pixels.data[q * 4 + 3] < 100) continue
          const qi = q * 4
          const dr = pixels.data[qi] - pixels.data[i], dg = pixels.data[qi + 1] - pixels.data[i + 1], db = pixels.data[qi + 2] - pixels.data[i + 2]
          if (Math.sqrt(dr * dr + dg * dg + db * db) > 58 || distance(q, br, bg, bb) > 150) continue
          mask[q] = 1; queue[tail++] = q
        }
      }

      const gap = width < 640 ? 5 : 4
      const ox = (width - iw) / 2
      const oy = (height - ih) / 2
      const next: Dot[] = []
      for (let y = 0; y < ih; y += gap) {
        for (let x = 0; x < iw; x += gap) {
          const p = y * iw + x
          const i = p * 4
          const alpha = pixels.data[i + 3] / 255
          if (alpha < 0.12 || mask[p]) continue
          const lum = (pixels.data[i] * 0.2126 + pixels.data[i + 1] * 0.7152 + pixels.data[i + 2] * 0.0722) / 255
          const tx = ox + x + gap / 2
          const ty = oy + y + gap / 2
          next.push({
            x: tx + (reducedMotion ? 0 : (Math.random() - 0.5) * width * 0.7),
            y: ty + (reducedMotion ? 0 : (Math.random() - 0.5) * height * 0.7),
            tx, ty, vx: 0, vy: 0,
            r: 0.65 + lum * 0.65,
            shade: Math.round(125 + lum * 130),
            phase: Math.random() * Math.PI * 2,
          })
        }
      }
      dots = next
      startTime = performance.now()
    }

    const resize = () => {
      const rect = frame.getBoundingClientRect()
      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = '100%'
      canvas.style.height = '100%'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      build()
    }

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointerX = event.clientX - rect.left
      pointerY = event.clientY - rect.top
    }
    const onPointerLeave = () => {
      pointerX = -1000
      pointerY = -1000
    }

    image.onload = () => {
      imageReady = true
      resize()
    }
    image.onerror = () => {
      imageReady = false
    }

    const observer = new ResizeObserver(resize)
    observer.observe(frame)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    frame.addEventListener('pointerleave', onPointerLeave)
    resize()

    const tick = (now: number) => {
      if (!alive) return
      ctx.clearRect(0, 0, width, height)
      const assembly = reducedMotion ? 1 : Math.min(1, (now - startTime) / 1200)
      const ease = 1 - Math.pow(1 - assembly, 3)

      for (const dot of dots) {
        const dx = dot.tx - dot.x
        const dy = dot.ty - dot.y
        dot.vx += dx * (reducedMotion ? 0.18 : 0.045)
        dot.vy += dy * (reducedMotion ? 0.18 : 0.045)

        const mx = dot.x - pointerX
        const my = dot.y - pointerY
        const distance = Math.sqrt(mx * mx + my * my)
        if (!reducedMotion && distance < 78 && distance > 0.01) {
          const force = (1 - distance / 78) * 1.8
          dot.vx += (mx / distance) * force
          dot.vy += (my / distance) * force
        }

        dot.vx *= 0.82
        dot.vy *= 0.82
        dot.x += dot.vx
        dot.y += dot.vy

        const settle = ease
        const wobble = reducedMotion ? 0 : Math.sin(now * 0.001 + dot.phase) * 0.22
        const alpha = Math.min(1, 0.35 + settle * 0.65)
        ctx.fillStyle = `rgba(${dot.shade}, ${dot.shade}, ${Math.min(255, dot.shade + 4)}, ${alpha})`
        ctx.beginPath()
        ctx.arc(dot.x, dot.y + wobble, dot.r, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      frame.removeEventListener('pointerleave', onPointerLeave)
      image.onload = null
      image.onerror = null
    }
  }, [])

  return (
    <div ref={frameRef} className="relative min-h-[420px] overflow-hidden rounded-2xl border border-white/10 bg-[#171619] sm:min-h-[560px] lg:min-h-[720px]">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-label="Interactive particle portrait of Christy Francis" role="img" />
      <p className="pointer-events-none absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
        Move your cursor through the portrait
      </p>
    </div>
  )
}
