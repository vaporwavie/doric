/**
 * Half-width of the silhouette at normalized vertical position `y` ∈ [0, 1],
 * expressed as a fraction of canvas width (0 … 0.5). The silhouette is centered
 * on the horizontal axis (u = 0.5), so a pixel at `u` is inside when
 * `|u - 0.5| <= silhouette(y)`. Return 0 to leave a row empty.
 */
export type Silhouette = (y: number) => number

/**
 * Brightness ∈ [0, 1] for an interior pixel. `u` ∈ [0, 1] runs across the full
 * canvas width, `y` ∈ [0, 1] down its height, and `hw` is `silhouette(y)` —
 * passed in so shaders don't have to recompute it. Higher values bias the pixel
 * toward "on" after dithering.
 */
export type Shade = (u: number, y: number, hw: number) => number
