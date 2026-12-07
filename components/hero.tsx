'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import dynamic from 'next/dynamic'
import { BADGE_IDENTITY } from '@/lib/badge-config'
import { BadgeFallback } from './badge-fallback'
import { ParticleName } from './particle-name'

const IDCardScene = dynamic(() => import('./id-card/id-card-scene'), {
  ssr: false,
})

const noopSubscribe = () => () => {}

let webglSupport: boolean | undefined
function detectWebGL() {
  if (webglSupport !== undefined) return webglSupport
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') ?? canvas.getContext('webgl')
    webglSupport = Boolean(gl)
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    webglSupport = false
  }
  return webglSupport
}

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

export function Hero() {
  const [released, setReleased] = useState(false)

  const webgl = useSyncExternalStore(noopSubscribe, detectWebGL, () => null)
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => false,
  )

  useEffect(() => {
    // A timer rather than an animation-frame callback, so the badge still drops
    // when the page sits in a throttled or background frame.
    const id = window.setTimeout(() => setReleased(true), reducedMotion ? 0 : 350)
    return () => window.clearTimeout(id)
  }, [reducedMotion])

  return (
    <section className="relative h-svh w-full overflow-hidden">
      <ParticleName text="CHRISTY" reducedMotion={reducedMotion} />
      <div
        className="absolute inset-0 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-700"
        onPointerDown={() => setReleased(true)}
        role="img"
        aria-label={`Interactive 3D ID badge for ${BADGE_IDENTITY.name}, ${BADGE_IDENTITY.role}, hanging from a lanyard. Drag to swing, click to flip.`}
      >
        {webgl === false ? (
          <BadgeFallback />
        ) : webgl ? (
          <IDCardScene released={released} reducedMotion={reducedMotion} />
        ) : null}
      </div>
      <header className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center px-6 py-6 md:px-12 md:py-8">
        <a
          href="/"
          className="pointer-events-auto font-sans text-xl font-bold tracking-tight text-foreground transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          aria-label="Christy Francis home"
        >
          Christy<span className="text-accent">.</span>
          <span className="font-mono text-base font-medium text-muted-foreground">portfolio</span>
        </a>
      </header>
    </section>
  )
}
