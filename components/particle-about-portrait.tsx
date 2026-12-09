'use client'

import { useEffect, useRef, useState } from 'react'
import { ParticleEngine } from '@/lib/particles/particle-engine'

const PORTRAIT_SRC = '/images/mascot-cutout.png'
const HINT_RESERVE_PX = 24

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : 'Something went wrong while processing the portrait.'
}

export function ParticleAboutPortrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const frameEl = frameRef.current
    if (!canvas || !frameEl) return

    let cancelled = false
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    let engine: ParticleEngine
    try {
      engine = new ParticleEngine(canvas, {
        reducedMotion: reducedMotionQuery.matches,
        interactionTarget: frameEl,
        deferAssembly: true,
      })
    } catch (err) {
      setError(getErrorMessage(err))
      return
    }

    const onReducedMotionChange = (event: MediaQueryListEvent) => {
      engine.setReducedMotion(event.matches)
    }
    reducedMotionQuery.addEventListener('change', onReducedMotionChange)

    const measure = () => {
      if (cancelled) return
      const frameRect = frameEl.getBoundingClientRect()
      try {
        // The canvas is viewport-fixed, so target coordinates are viewport coordinates.
        // Avoid resizing the canvas while scrolling; resizing clears it and can flash.
        engine.setFrame({
          x: frameRect.left,
          y: frameRect.top,
          width: frameRect.width,
          height: Math.max(0, frameRect.height - HINT_RESERVE_PX),
        })
      } catch (err) {
        setError(getErrorMessage(err))
      }
    }

    let resizeTimer = 0
    const resizeObserver = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(measure, 120)
    })
    resizeObserver.observe(frameEl)
    measure()
    window.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure, { passive: true })

    let activeObserver: IntersectionObserver | null = null
    let revealObserver: IntersectionObserver | null = null
    if (typeof IntersectionObserver !== 'undefined') {
      activeObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0]
          if (!entry) return
          engine.setActive(entry.isIntersecting)
        },
        {
          rootMargin: '240px 0px',
          threshold: 0,
        },
      )
      activeObserver.observe(frameEl)

      revealObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0]
          if (!entry?.isIntersecting) return
          engine.reveal()
          revealObserver?.disconnect()
          revealObserver = null
        },
        {
          threshold: 0.1,
        },
      )
      revealObserver.observe(frameEl)
    } else {
      engine.setActive(true)
      engine.reveal()
    }

    const image = new Image()
    image.decoding = 'async'
    image.onload = () => {
      if (cancelled) return
      try {
        engine.setImage(image)
        setError(null)
      } catch (err) {
        setError(getErrorMessage(err))
      }
    }
    image.onerror = () => {
      if (!cancelled) {
        setError('Unable to load the particle portrait image.')
      }
    }
    image.src = PORTRAIT_SRC

    return () => {
      cancelled = true
      window.clearTimeout(resizeTimer)
      window.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
      resizeObserver.disconnect()
      activeObserver?.disconnect()
      revealObserver?.disconnect()
      reducedMotionQuery.removeEventListener('change', onReducedMotionChange)
      image.onload = null
      image.onerror = null
      engine.destroy()
    }
  }, [])

  return (
    <div
      ref={frameRef}
      className="relative min-h-[460px] w-full cursor-crosshair select-none sm:min-h-[580px] lg:min-h-[720px]"
      role="img"
      aria-label="Interactive particle portrait of Christy Francis"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 h-[100dvh] w-screen"
      />
      {error ? (
        <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
          <p role="alert" className="max-w-xs font-mono text-xs text-muted-foreground">
            {error}
          </p>
        </div>
      ) : null}
      <p className="pointer-events-none absolute inset-x-0 bottom-0 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 lg:left-2 lg:text-left">
        Move cursor to disturb · Click to scatter
      </p>
    </div>
  )
}
