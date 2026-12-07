import * as THREE from 'three'
import { BADGE_CONFIG, SLOT_CENTER_Y } from '@/lib/badge-config'

const { width: W, height: H, cornerRadius, slot, depth, bevel } =
  BADGE_CONFIG.card

function roundedRectPath<T extends THREE.Path>(
  path: T,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): T {
  path.moveTo(x + r, y)
  path.lineTo(x + w - r, y)
  path.quadraticCurveTo(x + w, y, x + w, y + r)
  path.lineTo(x + w, y + h - r)
  path.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  path.lineTo(x + r, y + h)
  path.quadraticCurveTo(x, y + h, x, y + h - r)
  path.lineTo(x, y + r)
  path.quadraticCurveTo(x, y, x + r, y)
  return path
}

/** Card outline (centred on the origin) with the strap slot cut out as a real hole. */
function createCardShape(inset = 0) {
  const shape = roundedRectPath(
    new THREE.Shape(),
    -W / 2 + inset,
    -H / 2 + inset,
    W - inset * 2,
    H - inset * 2,
    cornerRadius - inset,
  )
  const hole = roundedRectPath(
    new THREE.Path(),
    -slot.width / 2 - inset,
    SLOT_CENTER_Y - slot.height / 2 - inset,
    slot.width + inset * 2,
    slot.height + inset * 2,
    slot.height / 2 + inset,
  )
  // Hole winding must be opposite to the outer contour.
  shape.holes.push(new THREE.Path(hole.getPoints(24).reverse()))
  return shape
}

/** Maps shape-space XY to 0..1 UVs so canvas textures line up with the card outline. */
function remapPlanarUVs(geometry: THREE.BufferGeometry) {
  const pos = geometry.attributes.position
  const uv = new Float32Array(pos.count * 2)
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = (pos.getX(i) + W / 2) / W
    uv[i * 2 + 1] = (pos.getY(i) + H / 2) / H
  }
  geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
}

/** Bevelled plastic core. Group 0 = faces, group 1 = edges (three's extrude convention). */
export function createCardBodyGeometry() {
  const geometry = new THREE.ExtrudeGeometry(createCardShape(bevel), {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 4,
    curveSegments: 16,
  })
  geometry.translate(0, 0, -depth / 2)
  geometry.computeVertexNormals()
  return geometry
}

/** Thin printed laminate that sits on the flat face of the core. */
export function createCardPrintGeometry() {
  const geometry = new THREE.ShapeGeometry(createCardShape(bevel * 1.4), 16)
  remapPlanarUVs(geometry)
  return geometry
}

/** Distance from the card centre to its flat printed face. */
export const PRINT_OFFSET = depth / 2 + bevel + 0.0006
