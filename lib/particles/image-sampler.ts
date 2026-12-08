export interface Frame {
  x: number
  y: number
  width: number
  height: number
}

export interface SampledImage {
  count: number
  gap: number
  tx: Float32Array
  ty: Float32Array
  shade: Float32Array
}

const MIN_ALPHA = 0.25

const MASK_LONG_SIDE = 720

let samplingCanvas: HTMLCanvasElement | null = null

function getSamplingContext(width: number, height: number) {
  if (!samplingCanvas) samplingCanvas = document.createElement('canvas')
  samplingCanvas.width = width
  samplingCanvas.height = height
  const ctx = samplingCanvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) throw new Error('Canvas 2D context is unavailable in this browser.')
  return ctx
}

function readPixels(image: HTMLImageElement, width: number, height: number) {
  const ctx = getSamplingContext(width, height)
  ctx.clearRect(0, 0, width, height)
  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(image, 0, 0, width, height)
  try {
    return ctx.getImageData(0, 0, width, height).data
  } catch {
    throw new Error('The browser blocked access to this image’s pixel data.')
  }
}

interface SubjectMask {
  width: number
  height: number
  /** 0 = background, 0.6 = silhouette edge, 1 = subject. */
  edge: Float32Array
}

const maskCache = new WeakMap<HTMLImageElement, SubjectMask | null>()

/**
 * Background removal runs at a fixed, fine resolution independent of dot density,
 * so thin outlines still separate light parts of the subject from a similar backdrop.
 */
function getSubjectMask(image: HTMLImageElement): SubjectMask | null {
  if (maskCache.has(image)) return maskCache.get(image) ?? null
  const ratio = Math.min(1, MASK_LONG_SIDE / Math.max(image.naturalWidth, image.naturalHeight))
  const width = Math.max(1, Math.round(image.naturalWidth * ratio))
  const height = Math.max(1, Math.round(image.naturalHeight * ratio))
  const data = readPixels(image, width, height)
  const background = detectBackground(data, width, height)
  const mask = background.kind === 'solid' ? { width, height, edge: floodBackground(data, width, height, background) } : null
  maskCache.set(image, mask)
  return mask
}

function mulberry32(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

type Background =
  | { kind: 'transparent' }
  | { kind: 'solid'; r: number; g: number; b: number }
  | { kind: 'none' }

/** Infers a removable background from the image border: transparent, a flat colour, or nothing. */
function detectBackground(data: Uint8ClampedArray, cols: number, rows: number): Background {
  let r = 0
  let g = 0
  let b = 0
  let a = 0
  let n = 0
  const samples: number[] = []

  const visit = (x: number, y: number) => {
    const i = (y * cols + x) * 4
    r += data[i]
    g += data[i + 1]
    b += data[i + 2]
    a += data[i + 3]
    samples.push(i)
    n++
  }

  for (let x = 0; x < cols; x++) {
    visit(x, 0)
    visit(x, rows - 1)
  }
  for (let y = 1; y < rows - 1; y++) {
    visit(0, y)
    visit(cols - 1, y)
  }
  if (n === 0) return { kind: 'none' }

  if (a / n < 128) return { kind: 'transparent' }

  const mr = r / n
  const mg = g / n
  const mb = b / n
  let variance = 0
  for (const i of samples) {
    const dr = data[i] - mr
    const dg = data[i + 1] - mg
    const db = data[i + 2] - mb
    variance += dr * dr + dg * dg + db * db
  }
  const deviation = Math.sqrt(variance / n)
  return deviation < 32 ? { kind: 'solid', r: mr, g: mg, b: mb } : { kind: 'none' }
}

const NEIGHBOR_TOLERANCE = 14
const GLOBAL_TOLERANCE = 70

/**
 * Marks background by flooding inward from the border through colour-continuous pixels,
 * so soft gradients and contact shadows are removed without eating into the subject.
 * Returns each pixel's colour distance to the nearest background region (0 = background).
 */
function floodBackground(
  data: Uint8ClampedArray,
  cols: number,
  rows: number,
  bg: { r: number; g: number; b: number },
) {
  const total = cols * rows
  const isBackground = new Uint8Array(total)
  const queue = new Uint32Array(total)
  let head = 0
  let tail = 0

  const distTo = (i: number, r: number, g: number, b: number) => {
    const dr = data[i] - r
    const dg = data[i + 1] - g
    const db = data[i + 2] - b
    return Math.sqrt(dr * dr + dg * dg + db * db)
  }

  const trySeed = (p: number) => {
    if (isBackground[p]) return
    if (distTo(p * 4, bg.r, bg.g, bg.b) > GLOBAL_TOLERANCE * 0.6) return
    isBackground[p] = 1
    queue[tail++] = p
  }
  for (let x = 0; x < cols; x++) {
    trySeed(x)
    trySeed((rows - 1) * cols + x)
  }
  for (let y = 0; y < rows; y++) {
    trySeed(y * cols)
    trySeed(y * cols + cols - 1)
  }

  while (head < tail) {
    const p = queue[head++]
    const i = p * 4
    const col = p % cols
    for (let n = 0; n < 4; n++) {
      const q =
        n === 0 ? (col > 0 ? p - 1 : -1)
        : n === 1 ? (col < cols - 1 ? p + 1 : -1)
        : n === 2 ? (p >= cols ? p - cols : -1)
        : p < total - cols ? p + cols : -1
      if (q < 0 || isBackground[q]) continue
      const j = q * 4
      if (data[j + 3] < 128) {
        isBackground[q] = 1
        queue[tail++] = q
        continue
      }
      if (distTo(j, data[i], data[i + 1], data[i + 2]) > NEIGHBOR_TOLERANCE) continue
      if (distTo(j, bg.r, bg.g, bg.b) > GLOBAL_TOLERANCE) continue
      isBackground[q] = 1
      queue[tail++] = q
    }
  }

  // Soften the silhouette: pixels touching the background get a reduced weight.
  const edge = new Float32Array(total).fill(1)
  for (let p = 0; p < total; p++) {
    if (isBackground[p]) {
      edge[p] = 0
      continue
    }
    const col = p % cols
    const touches =
      (col > 0 && isBackground[p - 1]) ||
      (col < cols - 1 && isBackground[p + 1]) ||
      (p >= cols && isBackground[p - cols]) ||
      (p < total - cols && isBackground[p + cols])
    if (touches) edge[p] = 0.6
  }
  return edge
}

function samplePass(image: HTMLImageElement, frame: Frame, gap: number): SampledImage {
  const scale = Math.min(frame.width / image.naturalWidth, frame.height / image.naturalHeight)
  const fitW = image.naturalWidth * scale
  const fitH = image.naturalHeight * scale
  const cols = Math.max(1, Math.floor(fitW / gap))
  const rows = Math.max(1, Math.floor(fitH / gap))
  const offsetX = frame.x + (frame.width - cols * gap) / 2
  const offsetY = frame.y + (frame.height - rows * gap) / 2

  const mask = getSubjectMask(image)
  const data = readPixels(image, cols, rows)
  const total = cols * rows

  const maskAt = (p: number) => {
    if (!mask) return 1
    const col = p % cols
    const row = (p - col) / cols
    const x0 = Math.floor((col / cols) * mask.width)
    const x1 = Math.max(x0 + 1, Math.floor(((col + 1) / cols) * mask.width))
    const y0 = Math.floor((row / rows) * mask.height)
    const y1 = Math.max(y0 + 1, Math.floor(((row + 1) / rows) * mask.height))
    let sum = 0
    let n = 0
    for (let y = y0; y < y1 && y < mask.height; y++) {
      for (let x = x0; x < x1 && x < mask.width; x++) {
        sum += mask.edge[y * mask.width + x]
        n++
      }
    }
    const coverage = n ? sum / n : 0
    return coverage < 0.3 ? 0 : Math.min(1, coverage)
  }
  const keptIndex = new Uint32Array(total)
  const luminance = new Float32Array(total)
  const weight = new Float32Array(total)
  const histogram = new Uint32Array(256)
  let kept = 0

  for (let p = 0; p < total; p++) {
    const i = p * 4
    const alpha = data[i + 3] / 255
    if (alpha < MIN_ALPHA) continue

    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]
    const edge = maskAt(p)
    if (edge === 0) continue

    const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
    keptIndex[kept] = p
    luminance[kept] = lum
    weight[kept] = alpha * (0.4 + 0.6 * edge)
    histogram[Math.min(255, Math.round(lum * 255))]++
    kept++
  }

  // Auto-levels: stretch the 2nd–98th percentile so facial detail survives on a dark canvas.
  let lo = 0
  let hi = 1
  if (kept > 0) {
    const loTarget = kept * 0.02
    const hiTarget = kept * 0.98
    let acc = 0
    let loBin = 0
    let hiBin = 255
    let foundLo = false
    for (let bin = 0; bin < 256; bin++) {
      acc += histogram[bin]
      if (!foundLo && acc >= loTarget) {
        loBin = bin
        foundLo = true
      }
      if (acc >= hiTarget) {
        hiBin = bin
        break
      }
    }
    lo = loBin / 255
    hi = Math.max(lo + 0.08, hiBin / 255)
  }

  const random = mulberry32(cols * 7919 + rows)
  const tx = new Float32Array(kept)
  const ty = new Float32Array(kept)
  const shade = new Float32Array(kept)
  const jitter = gap * 0.16

  for (let k = 0; k < kept; k++) {
    const p = keptIndex[k]
    const col = p % cols
    const row = (p - col) / cols
    tx[k] = offsetX + (col + 0.5) * gap + (random() - 0.5) * jitter
    ty[k] = offsetY + (row + 0.5) * gap + (random() - 0.5) * jitter
    const normalized = Math.min(1, Math.max(0, (luminance[k] - lo) / (hi - lo)))
    shade[k] = Math.min(1, (0.16 + 0.84 * Math.pow(normalized, 0.9)) * weight[k])
  }

  return { count: kept, gap, tx, ty, shade }
}

/**
 * Converts an image into particle targets fitted inside `frame`, choosing the grid spacing
 * so the portrait is drawn with as close to `targetCount` dots as possible, then trimming to it exactly.
 */
export function sampleImage(image: HTMLImageElement, frame: Frame, targetCount: number): SampledImage {
  if (!image.naturalWidth || !image.naturalHeight) {
    throw new Error('The image has no readable dimensions.')
  }
  if (frame.width < 8 || frame.height < 8 || targetCount <= 0) {
    return { count: 0, gap: 1, tx: new Float32Array(0), ty: new Float32Array(0), shade: new Float32Array(0) }
  }

  const scale = Math.min(frame.width / image.naturalWidth, frame.height / image.naturalHeight)
  const fitArea = image.naturalWidth * scale * image.naturalHeight * scale
  let gap = Math.max(0.8, Math.sqrt((fitArea * 0.5) / targetCount))
  let result = samplePass(image, frame, gap)

  // Refine until the grid yields at least the target; the surplus is trimmed below.
  for (let attempt = 0; attempt < 6; attempt++) {
    if (result.count >= targetCount && result.count <= targetCount * 1.08) break
    const ratio = result.count > 0 ? Math.sqrt(result.count / targetCount) : 0.5
    gap = Math.max(0.8, gap * ratio * (result.count < targetCount ? 0.98 : 1.01))
    result = samplePass(image, frame, gap)
    if (gap === 0.8) break
  }
  return trimToCount(result, targetCount)
}

/** Drops an evenly spread subset of dots so the final count matches exactly. */
function trimToCount(sampled: SampledImage, targetCount: number): SampledImage {
  if (sampled.count <= targetCount) return sampled
  const tx = new Float32Array(targetCount)
  const ty = new Float32Array(targetCount)
  const shade = new Float32Array(targetCount)
  const step = sampled.count / targetCount
  for (let k = 0; k < targetCount; k++) {
    const src = Math.floor(k * step)
    tx[k] = sampled.tx[src]
    ty[k] = sampled.ty[src]
    shade[k] = sampled.shade[src]
  }
  return { count: targetCount, gap: sampled.gap, tx, ty, shade }
}
