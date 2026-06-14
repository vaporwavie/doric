// The curated facade — what most consumers want. For the low-level primitives
// (rasterize, gridToSvg, slice, the dither matrix, math helpers) import the
// `doric/core` entry point instead.

export { render } from './render.ts'
export { checkTiling } from './slice.ts'

export type { Silhouette, Shade } from './types.ts'
export type { Grid } from './raster.ts'
export type { Svg } from './svg.ts'
export type { Cut, Piece } from './slice.ts'
export type { RenderOptions, RenderResult } from './render.ts'
