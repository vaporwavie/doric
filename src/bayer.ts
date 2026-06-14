/** An N×N ordered-dither threshold matrix holding the values 0 … N²−1. */
export type DitherMatrix = number[][]

/** The classic 8×8 Bayer matrix — doric's default ordered-dither pattern. */
export const BAYER8: DitherMatrix = [
  [0, 32, 8, 40, 2, 34, 10, 42],
  [48, 16, 56, 24, 50, 18, 58, 26],
  [12, 44, 4, 36, 14, 46, 6, 38],
  [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41],
  [51, 19, 59, 27, 49, 17, 57, 25],
  [15, 47, 7, 39, 13, 45, 5, 37],
  [63, 31, 55, 23, 61, 29, 53, 21],
]

/**
 * Threshold ∈ (0, 1) for pixel (`x`, `y`) under `matrix`, which tiles across the
 * plane. A pixel is drawn when its brightness exceeds this value.
 */
export function threshold(matrix: DitherMatrix, x: number, y: number): number {
  const n = matrix.length
  return (matrix[y % n][x % n] + 0.5) / (n * n)
}
