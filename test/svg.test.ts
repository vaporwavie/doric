import { test } from 'node:test'
import assert from 'node:assert/strict'
import { gridToSvg, type Grid } from '../src/core.ts'

/** Build a grid from `#`/`.` rows for legible fixtures. */
function gridFrom(rows: string[]): Grid {
  const height = rows.length
  const width = rows[0].length
  const data = new Uint8Array(width * height)
  rows.forEach((row, y) => {
    for (let x = 0; x < width; x++) if (row[x] === '#') data[y * width + x] = 1
  })
  return { width, height, data }
}

test('run-length-encodes each horizontal span as one rect', () => {
  const grid = gridFrom([
    '##.##',
    '.....',
    '#####',
  ])
  const { svg, runs } = gridToSvg(grid)
  assert.equal(runs, 3) // two spans in row 0, one in row 2
  assert.match(svg, /viewBox="0 0 5 3"/)
  assert.ok(svg.includes('M0 0h2'))
  assert.ok(svg.includes('M3 0h2'))
  assert.ok(svg.includes('M0 2h5'))
})

test('region re-bases coordinates to the slice', () => {
  const grid = gridFrom([
    '.....',
    '..#..',
    '.....',
  ])
  const { svg, height } = gridToSvg(grid, { y: 1, height: 1 })
  assert.equal(height, 1)
  assert.match(svg, /viewBox="0 0 5 1"/)
  assert.ok(svg.includes('M2 0h1')) // row 1 re-based to y=0
})

test('honors the fill option', () => {
  const grid = gridFrom(['#'])
  assert.ok(gridToSvg(grid, undefined, { fill: '#E8E8E5' }).svg.includes('fill="#E8E8E5"'))
})
