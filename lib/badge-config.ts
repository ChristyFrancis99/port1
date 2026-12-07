/**
 * Central tuning for the hanging ID badge.
 *
 * Units: the simulation works in "scene units". 1 unit ≈ 33.75 mm, so a
 * standard CR80 badge (54 × 85.6 mm) is 1.6 × 2.536 units. Because the scene is
 * scaled ~30× compared to reality, gravity is scaled too (≈ -40 u/s²) so the
 * pendulum period still *feels* like a real badge on a ~13 cm lanyard drop.
 */
export const BADGE_IDENTITY = {
  name: 'Christy Francis',
  role: 'Creative Developer',
  idNumber: 'CF-2026-0417',
  location: 'Lisbon, PT',
  since: '2016',
  email: 'hello@alexmorgan.dev',
  avatar: '/images/avatar.png',
  strapText: 'CHRISTY FRANCIS  /  PORTFOLIO 2026  /  ',
} as const

export const BADGE_CONFIG = {
  card: {
    width: 1.76,
    height: 2.79,
    /** Core extrusion depth; bevels add `bevel` on each face. */
    depth: 0.014,
    bevel: 0.006,
    cornerRadius: 0.12,
    /** Strap slot punched near the top edge (centre measured from the top). */
    slot: { width: 0.396, height: 0.077, fromTop: 0.187 },
    mass: 1,
  },
  physics: {
    gravity: -40,
    /**
     * Rope length per segment (the strap is anchor → 3 segment bodies → clip).
     * Rope joints only cap distance, so the fabric can go slack but never stretch.
     */
    segmentLength: 1,
    segmentMass: 0.04,
    anchor: [0, 4, 0] as [number, number, number],
    cardLinearDamping: 1.1,
    cardAngularDamping: 2.2,
    segmentLinearDamping: 2.5,
    segmentAngularDamping: 2.5,
    /** Restoring torque that makes a twisted lanyard unwind towards the camera. */
    twistStiffness: 1.4,
    maxLinearVelocity: 22,
    maxAngularVelocity: 14,
    /** Angle (radians) the badge is lifted to before gravity takes over on load. */
    entranceAngle: 0.62,
  },
  interaction: {
    /** How strongly smoothed pointer motion nudges the badge. */
    pointerSensitivity: 0.9,
    pointerSmoothing: 6,
    /** Spring constant of the temporary drag constraint (1/s). */
    dragStiffness: 14,
    /** Fraction of velocity error corrected per second while dragging. */
    dragResponse: 18,
    maxDragImpulse: 2.5,
    /** Drag targets are clamped to this box so the badge stays on screen. */
    bounds: { x: 2.2, yMin: -2.6, yMax: 2.4 },
    /** A press shorter/stiller than this counts as a click and flips the card. */
    clickMaxDistancePx: 6,
    clickMaxDurationMs: 350,
    /** Spin (rad/s about the strap axis) given to the card when it is flipped. */
    flipSpin: 11,
    /** Restoring torque per radian towards the target face after a flip. */
    flipStiffness: 2.6,
    /** How long (s) the stronger flip spring stays engaged before relaxing. */
    flipSettleTime: 1.8,
  },
  lighting: {
    key: 2.2,
    rim: 60,
    fill: 0.5,
    environment: 0.9,
  },
  camera: {
    position: [0, 0, 13] as [number, number, number],
    fov: 25,
    /** Pull the camera back on tall, narrow viewports so the badge never clips. */
    narrowAspectZ: 16,
  },
  strap: {
    width: 0.11,
    samples: 80,
    /** World length that one repeat of the printed strap texture covers. */
    printRepeatLength: 2.2,
  },
} as const

export const SLOT_CENTER_Y =
  BADGE_CONFIG.card.height / 2 - BADGE_CONFIG.card.slot.fromTop
/** Card-local Y of the point where the lanyard (and its joint) meets the clip. */
export const ATTACH_Y = SLOT_CENTER_Y + 0.56
