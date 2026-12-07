'use client'

import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { useThree } from '@react-three/fiber'
import { BADGE_CONFIG, BADGE_IDENTITY } from '@/lib/badge-config'
import { jetbrainsMono, spaceGrotesk } from '@/lib/fonts'

const INK = '#141218'
const PAPER = '#ecebef'
const MUTED = '#6d6a76'
const ACCENT = '#d63a8c'

const TEX_W = 1024
const TEX_H = Math.round(
  (TEX_W * BADGE_CONFIG.card.height) / BADGE_CONFIG.card.width,
)

const display = spaceGrotesk.style.fontFamily
const mono = jetbrainsMono.style.fontFamily

/** Converts card-space units (scene units from the card's top-left) to texture pixels. */
const px = (units: number) => (units / BADGE_CONFIG.card.width) * TEX_W

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
}

function drawSlotRing(ctx: CanvasRenderingContext2D) {
  const { slot } = BADGE_CONFIG.card
  const w = px(slot.width) + 34
  const h = px(slot.height) + 34
  const cx = TEX_W / 2
  const cy = px(slot.fromTop)
  roundRect(ctx, cx - w / 2, cy - h / 2, w, h, h / 2)
  ctx.fillStyle = '#d9d8de'
  ctx.fill()
  ctx.lineWidth = 3
  ctx.strokeStyle = 'rgba(20,18,24,0.18)'
  ctx.stroke()
}

/** Deterministic barcode so the print never changes between renders. */
function drawBarcode(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  seed: string,
) {
  let state = 0
  for (const ch of seed) state = (state * 31 + ch.charCodeAt(0)) >>> 0
  const rand = () => {
    state = (state * 1664525 + 1013904223) >>> 0
    return state / 4294967296
  }
  ctx.fillStyle = INK
  let cursor = x
  while (cursor < x + w) {
    const bar = 3 + Math.floor(rand() * 4) * 3
    const gap = 3 + Math.floor(rand() * 3) * 3
    if (cursor + bar > x + w) break
    ctx.fillRect(cursor, y, bar, h)
    cursor += bar + gap
  }
}

function drawCardFront(
  ctx: CanvasRenderingContext2D,
  avatar: HTMLImageElement | null,
) {
  const pad = 72
  ctx.fillStyle = PAPER
  ctx.fillRect(0, 0, TEX_W, TEX_H)

  // Subtle laminate grain so the surface does not read as a flat colour.
  ctx.globalAlpha = 0.035
  for (let i = 0; i < 2200; i++) {
    ctx.fillStyle = i % 2 ? '#000' : '#fff'
    ctx.fillRect(Math.random() * TEX_W, Math.random() * TEX_H, 2, 2)
  }
  ctx.globalAlpha = 1

  drawSlotRing(ctx)

  // Header row
  const headerY = 330
  ctx.fillStyle = INK
  ctx.font = `700 54px ${display}`
  ctx.textBaseline = 'alphabetic'
  ctx.fillText('AM', pad, headerY)
  ctx.fillStyle = ACCENT
  ctx.beginPath()
  ctx.arc(pad + 98, headerY - 6, 9, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = MUTED
  ctx.font = `500 26px ${mono}`
  ctx.textAlign = 'right'
  ctx.fillText('PORTFOLIO PASS', TEX_W - pad, headerY - 22)
  ctx.fillText('ALL ACCESS / 2026', TEX_W - pad, headerY + 12)
  ctx.textAlign = 'left'

  ctx.fillStyle = INK
  ctx.fillRect(pad, headerY + 44, TEX_W - pad * 2, 3)

  // Photo
  const photoY = headerY + 96
  const photoSize = TEX_W - pad * 2
  const photoH = photoSize * 0.82
  ctx.save()
  roundRect(ctx, pad, photoY, photoSize, photoH, 28)
  ctx.clip()
  ctx.fillStyle = '#cfced6'
  ctx.fillRect(pad, photoY, photoSize, photoH)
  if (avatar) {
    const scale = Math.max(photoSize / avatar.width, photoH / avatar.height)
    const dw = avatar.width * scale
    const dh = avatar.height * scale
    ctx.drawImage(
      avatar,
      pad + (photoSize - dw) / 2,
      photoY + (photoH - dh) / 2 - dh * 0.04,
      dw,
      dh,
    )
  }
  ctx.restore()

  // Accent tab overlapping the photo edge
  const tabY = photoY + photoH - 28
  roundRect(ctx, pad + 28, tabY, 250, 56, 28)
  ctx.fillStyle = ACCENT
  ctx.fill()
  ctx.fillStyle = PAPER
  ctx.font = `500 26px ${mono}`
  ctx.fillText('AVAILABLE', pad + 66, tabY + 37)

  // Name + role
  const nameY = tabY + 170
  ctx.fillStyle = INK
  ctx.font = `700 104px ${display}`
  ctx.fillText(BADGE_IDENTITY.name, pad - 4, nameY)
  ctx.fillStyle = MUTED
  ctx.font = `500 44px ${display}`
  ctx.fillText(BADGE_IDENTITY.role, pad, nameY + 66)

  // Details grid
  const gridY = nameY + 150
  const colW = (TEX_W - pad * 2) / 3
  const details: [string, string][] = [
    ['ID NO.', BADGE_IDENTITY.idNumber],
    ['BASED IN', BADGE_IDENTITY.location],
    ['SINCE', BADGE_IDENTITY.since],
  ]
  ctx.fillStyle = 'rgba(20,18,24,0.14)'
  ctx.fillRect(pad, gridY - 52, TEX_W - pad * 2, 2)
  details.forEach(([label, value], i) => {
    const x = pad + colW * i
    ctx.fillStyle = MUTED
    ctx.font = `500 22px ${mono}`
    ctx.fillText(label, x, gridY)
    ctx.fillStyle = INK
    ctx.font = `500 30px ${mono}`
    ctx.fillText(value, x, gridY + 44)
  })

  // Footer barcode
  const barY = TEX_H - pad - 110
  drawBarcode(ctx, pad, barY, 520, 92, BADGE_IDENTITY.idNumber)
  ctx.fillStyle = MUTED
  ctx.font = `500 22px ${mono}`
  ctx.textAlign = 'right'
  ctx.fillText(BADGE_IDENTITY.email, TEX_W - pad, barY + 40)
  ctx.fillText('NON-TRANSFERABLE', TEX_W - pad, barY + 84)
  ctx.textAlign = 'left'
}

function drawCardBack(ctx: CanvasRenderingContext2D) {
  const pad = 72
  ctx.fillStyle = INK
  ctx.fillRect(0, 0, TEX_W, TEX_H)
  drawSlotRing(ctx)

  ctx.fillStyle = PAPER
  ctx.font = `700 300px ${display}`
  ctx.fillText('AM', pad - 12, 720)
  ctx.fillStyle = ACCENT
  ctx.beginPath()
  ctx.arc(pad + 560, 700, 34, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = '#9b98a5'
  ctx.font = `500 28px ${mono}`
  const lines = [
    'IF FOUND, PLEASE RETURN TO',
    BADGE_IDENTITY.email.toUpperCase(),
    '',
    'THIS PASS GRANTS ACCESS TO',
    'SELECTED WORK, EXPERIMENTS',
    'AND OCCASIONAL COFFEE.',
  ]
  lines.forEach((line, i) => ctx.fillText(line, pad, 920 + i * 48))

  ctx.fillStyle = 'rgba(236,235,239,0.16)'
  ctx.fillRect(pad, TEX_H - pad - 90, TEX_W - pad * 2, 2)
  ctx.fillStyle = PAPER
  ctx.font = `500 26px ${mono}`
  ctx.fillText(BADGE_IDENTITY.idNumber, pad, TEX_H - pad - 30)
  ctx.textAlign = 'right'
  ctx.fillText('VALID 2026', TEX_W - pad, TEX_H - pad - 30)
  ctx.textAlign = 'left'
}

const STRAP_W = 128
const STRAP_H = 2048

function drawStrap(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = '#17151b'
  ctx.fillRect(0, 0, STRAP_W, STRAP_H)

  // Woven texture: fine horizontal ribs.
  for (let y = 0; y < STRAP_H; y += 4) {
    ctx.fillStyle = y % 8 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.25)'
    ctx.fillRect(0, y, STRAP_W, 2)
  }

  // Stitching near both edges.
  ctx.fillStyle = 'rgba(236,235,239,0.35)'
  for (let y = 0; y < STRAP_H; y += 22) {
    ctx.fillRect(10, y, 3, 12)
    ctx.fillRect(STRAP_W - 13, y, 3, 12)
  }

  ctx.save()
  ctx.translate(STRAP_W / 2, 0)
  ctx.rotate(Math.PI / 2)
  ctx.font = `500 44px ${mono}`
  ctx.textBaseline = 'middle'
  const text = BADGE_IDENTITY.strapText
  const step = ctx.measureText(text).width
  for (let x = 0; x < STRAP_H; x += step) {
    let cursor = x
    for (const part of text.split('/')) {
      ctx.fillStyle = '#ecebef'
      ctx.fillText(part, cursor, 0)
      cursor += ctx.measureText(part).width
      if (cursor < x + step - 10) {
        ctx.fillStyle = ACCENT
        ctx.fillText('/', cursor, 0)
        cursor += ctx.measureText('/').width
      }
    }
  }
  ctx.restore()
}

function makeTexture(width: number, height: number) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return { canvas, ctx: canvas.getContext('2d')!, texture }
}

export function useBadgeTextures() {
  const maxAnisotropy = useThree((s) => s.gl.capabilities.getMaxAnisotropy())

  const textures = useMemo(() => {
    const front = makeTexture(TEX_W, TEX_H)
    const back = makeTexture(TEX_W, TEX_H)
    const strap = makeTexture(STRAP_W, STRAP_H)
    strap.texture.wrapS = THREE.ClampToEdgeWrapping
    strap.texture.wrapT = THREE.RepeatWrapping
    drawCardFront(front.ctx, null)
    drawCardBack(back.ctx)
    drawStrap(strap.ctx)
    return { front, back, strap }
  }, [])

  useEffect(() => {
    const anisotropy = Math.min(8, maxAnisotropy)
    for (const t of Object.values(textures)) {
      t.texture.anisotropy = anisotropy
      t.texture.needsUpdate = true
    }
  }, [textures, maxAnisotropy])

  // Redraw once web fonts and the portrait are ready so text stays crisp and on-brand.
  useEffect(() => {
    let cancelled = false
    const avatar = new Image()
    avatar.crossOrigin = 'anonymous'
    avatar.src = BADGE_IDENTITY.avatar
    const avatarReady = avatar
      .decode()
      .then(() => avatar)
      .catch(() => null)
    const fontsReady = Promise.all([
      document.fonts.load(`700 104px ${display}`),
      document.fonts.load(`500 44px ${display}`),
      document.fonts.load(`500 30px ${mono}`),
    ]).catch(() => undefined)

    Promise.all([avatarReady, fontsReady]).then(([img]) => {
      if (cancelled) return
      drawCardFront(textures.front.ctx, img)
      drawCardBack(textures.back.ctx)
      drawStrap(textures.strap.ctx)
      textures.front.texture.needsUpdate = true
      textures.back.texture.needsUpdate = true
      textures.strap.texture.needsUpdate = true
    })
    return () => {
      cancelled = true
    }
  }, [textures])

  useEffect(
    () => () => {
      for (const t of Object.values(textures)) t.texture.dispose()
    },
    [textures],
  )

  return {
    front: textures.front.texture,
    back: textures.back.texture,
    strap: textures.strap.texture,
  }
}
