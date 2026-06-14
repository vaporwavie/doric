import { rasterize, type Grid, type RasterizeOptions } from './raster.ts'
import { gridToSvg, type Svg, type SvgOptions } from './svg.ts'
import { slice, type Cut, type Piece } from './slice.ts'

export interface RenderOptions extends RasterizeOptions, SvgOptions {
  /** Vertical slices to emit as tileable pieces. */
  cuts?: Cut[]
}

export interface RenderResult {
  grid: Grid
  /** The whole surface as one SVG. */
  full: Svg
  /** One SVG per {@link Cut}, in order. Empty when no cuts were given. */
  pieces: Piece[]
}

/**
 * Rasterize a procedural surface and emit it as SVG — the whole thing, plus any
 * tileable {@link Cut} pieces. The one-call front door over
 * `rasterize` → `gridToSvg` / `slice`.
 */
export function render(opts: RenderOptions): RenderResult {
  const grid = rasterize(opts)
  const svgOpts: SvgOptions = { fill: opts.fill }
  return {
    grid,
    full: gridToSvg(grid, undefined, svgOpts),
    pieces: opts.cuts ? slice(grid, opts.cuts, svgOpts) : [],
  }
}
