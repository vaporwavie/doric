import { test } from 'node:test'
import assert from 'node:assert/strict'
import { render, rasterize, checkTiling, BAYER8, threshold, type Cut } from '../src/core.ts'

const sum = (data: Uint8Array): number => data.reduce((a, b) => a + b, 0)

test('thresholds brightness against the dither matrix', () => {
  // Full brightness clears every threshold; zero brightness clears none.
  const lit = rasterize({ width: 8, height: 8, silhouette: () => 0.5, shade: () => 1 })
  assert.equal(sum(lit.data), 64)
  const dark = rasterize({ width: 8, height: 8, silhouette: () => 0.5, shade: () => 0 })
  assert.equal(sum(dark.data), 0)
})

test('silhouette masks pixels outside the half-width', () => {
  const empty = rasterize({ width: 16, height: 4, silhouette: () => 0, shade: () => 1 })
  assert.equal(sum(empty.data), 0)
})

test('a mid-grey surface dithers to roughly half coverage', () => {
  const grid = rasterize({ width: 64, height: 64, silhouette: () => 0.5, shade: () => 0.5 })
  const ratio = sum(grid.data) / grid.data.length
  assert.ok(ratio > 0.4 && ratio < 0.6, `expected ~0.5 coverage, got ${ratio}`)
})

test('threshold is bounded and tiles every matrix width', () => {
  const t = threshold(BAYER8, 0, 0)
  assert.ok(t > 0 && t < 1)
  assert.equal(threshold(BAYER8, 0, 0), threshold(BAYER8, 8, 8))
})

test('render emits the whole surface plus one piece per cut', () => {
  const cuts: Cut[] = [
    { name: 'top', y: 0, height: 8 },
    { name: 'mid', y: 8, height: 8, repeat: true },
  ]
  const { full, pieces } = render({ width: 8, height: 24, silhouette: () => 0.5, shade: () => 1, cuts })
  assert.ok(full.runs > 0)
  assert.deepEqual(pieces.map((p) => p.name), ['top', 'mid'])
})

test('checkTiling flags misaligned starts and unaligned repeat heights', () => {
  assert.deepEqual(checkTiling([{ name: 'ok', y: 0, height: 8, repeat: true }]), [])
  const warns = checkTiling([
    { name: 'off', y: 3, height: 8 },
    { name: 'tile', y: 0, height: 5, repeat: true },
  ])
  assert.equal(warns.length, 2)
})
