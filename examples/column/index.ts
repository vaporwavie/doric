// Renders the column surface, prints an ASCII preview, and writes the full SVG
// plus its three tileable pieces to ./out/.
//
//   node examples/column/index.ts

import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { render, checkTiling, type Grid } from '../../src/index.ts'
import { width, height, fill, silhouette, shade, cuts } from './column.ts'

for (const warning of checkTiling(cuts)) console.warn(`⚠ ${warning}`)

const { grid, full, pieces } = render({ width, height, silhouette, shade, fill, cuts })

console.log(asciiPreview(grid))

const outDir = fileURLToPath(new URL('./out/', import.meta.url))
mkdirSync(outDir, { recursive: true })

const arts = [
  { ...full, name: 'column.svg' },
  ...pieces.map((p) => ({ ...p, name: `column-${p.name}.svg` })),
]

for (const a of arts) {
  writeFileSync(outDir + a.name, a.svg)
  const kb = (a.svg.length / 1024).toFixed(1)
  console.log(`${a.name.padEnd(22)} ${a.width}x${a.height}  runs=${a.runs}  ${kb} KB`)
}

/** Down-sample the grid to a coarse character ramp for a terminal preview. */
function asciiPreview(g: Grid, cols = 66, rows = 70): string {
  const ramp = ' .:-=+*#%@'
  let out = ''
  for (let py = 0; py < rows; py++) {
    for (let px = 0; px < cols; px++) {
      const x0 = Math.floor((px / cols) * g.width)
      const x1 = Math.floor(((px + 1) / cols) * g.width)
      const y0 = Math.floor((py / rows) * g.height)
      const y1 = Math.floor(((py + 1) / rows) * g.height)
      let on = 0
      let total = 0
      for (let y = y0; y < y1; y++) {
        for (let x = x0; x < x1; x++) {
          total++
          if (g.data[y * g.width + x]) on++
        }
      }
      const d = total ? on / total : 0
      out += ramp[Math.min(ramp.length - 1, Math.floor(d * ramp.length))]
    }
    out += '\n'
  }
  return out
}
