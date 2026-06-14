import { BAYER8, threshold, type DitherMatrix } from './bayer.ts'
import type { Silhouette, Shade } from './types.ts'

/** A 1-bit raster: row-major, `data[y * width + x]` is 1 when the pixel is on. */
export interface Grid {
  width: number
  height: number
  data: Uint8Array
}

export interface RasterizeOptions {
  width: number
  height: number
  silhouette: Silhouette
  shade: Shade
  /** Ordered-dither matrix. Defaults to {@link BAYER8}. */
  matrix?: DitherMatrix
}

/**
 * Sample a procedural surface into a 1-bit grid via ordered dithering. Pixels
 * outside the silhouette stay off; an interior pixel turns on when its
 * brightness clears the dither threshold for its position.
 */
export function rasterize(opts: RasterizeOptions): Grid {
  const { width, height, silhouette, shade, matrix = BAYER8 } = opts
  const data = new Uint8Array(width * height)
  for (let y = 0; y < height; y++) {
    const ny = (y + 0.5) / height
    const hw = silhouette(ny)
    if (hw <= 0) continue
    for (let x = 0; x < width; x++) {
      const u = (x + 0.5) / width
      if (Math.abs(u - 0.5) > hw) continue
      if (shade(u, ny, hw) > threshold(matrix, x, y)) data[y * width + x] = 1
    }
  }
  return { width, height, data }
}
