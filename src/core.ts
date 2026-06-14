// The full kit — every primitive, for building your own pipelines or shaders.
// The default `doric` entry re-exports only the high-level facade from here.

export { BAYER8, threshold, type DitherMatrix } from './bayer.ts'
export { clamp, lerp, smoothstep } from './math.ts'
export { rasterize, type Grid, type RasterizeOptions } from './raster.ts'
export { gridToSvg, type Region, type Svg, type SvgOptions } from './svg.ts'
export { slice, checkTiling, type Cut, type Piece } from './slice.ts'
export { render, type RenderOptions, type RenderResult } from './render.ts'
export type { Silhouette, Shade } from './types.ts'
