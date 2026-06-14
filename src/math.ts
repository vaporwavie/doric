/** Clamp `v` into [`lo`, `hi`] (defaults to the unit interval). */
export const clamp = (v: number, lo = 0, hi = 1): number => Math.min(hi, Math.max(lo, v))

/** Linear interpolation between `a` and `b` by `t`. */
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t

/** Hermite smoothstep: 0 below `edge0`, 1 above `edge1`, eased in between. */
export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}
