// The Doric column doric is named after — example #1, and the surface that
// proves the engine. It is pure: two functions plus a cut spec, no I/O. The
// shaft is drawn at a constant half-width (no entasis) so an 8px strip tiles
// seamlessly down the vertical axis.

import { clamp, lerp, smoothstep, type Silhouette, type Shade, type Cut } from '../../src/core.ts'

export const width = 132
export const height = 360
export const fill = '#E8E8E5' // neutral off-white limestone

const NF = 10 // flutes across the visible face
const SHW = 0.3 // constant shaft half-width — keeps the shaft tileable

// Vertical anatomy, as fractions of height (0 = top, 1 = bottom).
const ABA_BOT = 0.05
const ECH_BOT = 0.108
const NECK_BOT = 0.132
const SHAFT_BOT = 0.85
const BASE_BOT = 0.95

export const silhouette: Silhouette = (ny) => {
  if (ny < ABA_BOT) return 0.455 // abacus: square cap
  if (ny < ECH_BOT) {
    // echinus: convex cushion flaring from the neck up to the abacus
    const t = smoothstep(ABA_BOT, ECH_BOT, ny)
    return 0.3 + (0.44 - 0.3) * Math.pow(1 - t, 0.75)
  }
  if (ny < NECK_BOT) return 0.292 // necking band
  if (ny < SHAFT_BOT) return SHW // shaft: constant width so the strip tiles
  if (ny < BASE_BOT) {
    // base: stacked tori widening toward the plinth
    const t = smoothstep(SHAFT_BOT, BASE_BOT, ny)
    return lerp(SHW, 0.44, t)
  }
  return 0.46 // plinth
}

export const shade: Shade = (u, ny, hw) => {
  const r = (u - 0.5) / hw // -1 … 1 across the column
  // Cylindrical roundness, lit from the upper-left.
  const cyl = clamp(1 - Math.pow((r + 0.15) / 1.12, 2), 0.08, 1)

  let s = cyl

  // Fluting on the shaft + neck only.
  if (ny > ABA_BOT && ny < SHAFT_BOT) {
    const fl = 0.5 + 0.5 * Math.cos(2 * Math.PI * NF * u)
    s *= 0.62 + 0.38 * fl
  }

  // Crisp horizontal architectural grooves / shelf shadows.
  const lines = [ABA_BOT, ECH_BOT, NECK_BOT, 0.118, SHAFT_BOT, 0.892, 0.93, BASE_BOT]
  for (const ly of lines) {
    if (Math.abs(ny - ly) < 0.0028) s *= 0.25
  }

  // Capital + base read as smoother stone: lift their floor a touch.
  if (ny < NECK_BOT || ny > SHAFT_BOT) s = clamp(s * 0.9 + 0.18, 0, 1)

  return clamp(0.3 + 0.7 * s)
}

// Cut on multiples of 8 (the Bayer matrix size) so the dither stays
// phase-aligned across the capital → shaft → base seams.
const CAP_H = 56 // capital piece height (ends a few rows into the shaft)
const TILE_Y = 176 // top of the 8px shaft tile (mid-shaft, constant width)
const TILE_H = 8
const BASE_Y = 296 // top of the base piece (a few shaft rows above the base)

export const cuts: Cut[] = [
  { name: 'capital', y: 0, height: CAP_H },
  { name: 'shaft', y: TILE_Y, height: TILE_H, repeat: true },
  { name: 'base', y: BASE_Y, height: height - BASE_Y },
]
