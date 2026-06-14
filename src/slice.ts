import { BAYER8, type DitherMatrix } from './bayer.ts'
import type { Grid } from './raster.ts'
import { gridToSvg, type Svg, type SvgOptions } from './svg.ts'

/**
 * A named vertical slice of the grid. Set `repeat` for a band meant to tile
 * down an axis (e.g. a column shaft); {@link checkTiling} then verifies its
 * height keeps the dither phase-aligned across the seam.
 */
export interface Cut {
  name: string
  y: number
  height: number
  repeat?: boolean
}

export interface Piece extends Svg {
  name: string
  repeat: boolean
}

/** Render each {@link Cut} to its own SVG piece, in order. */
export function slice(grid: Grid, cuts: Cut[], opts?: SvgOptions): Piece[] {
  return cuts.map((c) => ({
    name: c.name,
    repeat: c.repeat ?? false,
    ...gridToSvg(grid, { y: c.y, height: c.height }, opts),
  }))
}

/**
 * Report seams where the ordered dither would visibly jump. For pieces to
 * recompose into one continuous surface, every cut must start on a multiple of
 * the matrix size, and any `repeat` band's height must be a multiple too — so
 * the pattern's phase carries across the seam. Returns one message per problem;
 * an empty array means the cuts tile cleanly.
 */
export function checkTiling(cuts: Cut[], matrix: DitherMatrix = BAYER8): string[] {
  const n = matrix.length
  const warnings: string[] = []
  for (const c of cuts) {
    if (c.y % n !== 0) {
      warnings.push(`cut "${c.name}" starts at y=${c.y}, not a multiple of ${n} — dither phase jumps at the seam`)
    }
    if (c.repeat && c.height % n !== 0) {
      warnings.push(`repeat cut "${c.name}" has height ${c.height}, not a multiple of ${n} — tile won't seam to itself`)
    }
  }
  return warnings
}
