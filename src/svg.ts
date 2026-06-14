import type { Grid } from './raster.ts'

/** A vertical band of a {@link Grid}: rows [`y`, `y` + `height`). */
export interface Region {
  y: number
  height: number
}

export interface SvgOptions {
  /** Path fill color. Default `#000`. */
  fill?: string
}

export interface Svg {
  svg: string
  /** Number of run-length-encoded horizontal spans in the path. */
  runs: number
  width: number
  height: number
}

/**
 * Encode a grid (or a vertical {@link Region} of it) as an SVG whose `<path>`
 * is one run-length-encoded rectangle per horizontal span of on-pixels.
 * Coordinates are re-based to the region, so the viewBox starts at (0, 0) — a
 * sliced band recomposes seamlessly when stacked.
 */
export function gridToSvg(grid: Grid, region?: Region, opts: SvgOptions = {}): Svg {
  const { width } = grid
  const oy = region?.y ?? 0
  const h = region?.height ?? grid.height
  const fill = opts.fill ?? '#000'
  let d = ''
  let runs = 0
  for (let y = 0; y < h; y++) {
    const rowBase = (oy + y) * width
    let x = 0
    while (x < width) {
      if (!grid.data[rowBase + x]) {
        x++
        continue
      }
      let len = 1
      while (x + len < width && grid.data[rowBase + x + len]) len++
      d += `M${x} ${y}h${len}v1h-${len}z`
      runs++
      x += len
    }
  }
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${h}" ` +
    `width="${width}" height="${h}" fill="${fill}" shape-rendering="crispEdges" ` +
    `preserveAspectRatio="xMidYMid meet"><path d="${d}"/></svg>`
  return { svg, runs, width, height: h }
}
