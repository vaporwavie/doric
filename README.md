# Doric

> The name is a nod to the Doric column it was born from (see [`examples/column`](examples/column)). Do not take it too seriously.

Procedural surfaces resulting in **tileable 1-bit dithered SVG**. Doric was first built to generate the big Greek Pillar seen in https://altura.software. I liked the result and decided to extract the core logic into a standalone library.

You hand Doric two pure functions: a `silhouette(y)` and a `shade(u, y)`. It samples them through an 8×8 Bayer ordered dither into a 1-bit grid, then emits a compact run-length-encoded SVG. Cut the grid into named bands and the pieces recompose seamlessly at any height, because the cuts stay phase-aligned to the dither.

It does one thing. It is **not** a general image ditherer: there is no raster input, no alternate algorithms, no PNG. The differentiator is the pairing: dithering a _procedural surface_ into a _tileable vector_. Almost nothing does that.


## Install

This library is not yet published to npm. You can install it from the source code.


## Quickstart

Assuming you grabbed the source code, you can run the following example:

```bash
node examples/column/index.ts   # prints an ASCII preview, writes SVGs to out/
```

If you want to see the result, you can open the `out/column.svg` file in your browser.


## API

Two entry points: the default is a tight facade; reach into `doric/core` only when you want the primitives.

`doric` is the high-level facade most code wants:

| Export                       | What it does                                          |
| ---------------------------- | ----------------------------------------------------- |
| `render(opts)`               | Front door: rasterize → full SVG + tileable `pieces`. |
| `checkTiling(cuts, matrix?)` | Report seams where the dither would visibly jump.     |

`doric/core` is the full kit, for building your own pipelines or shaders:

| Export                            | What it does                                                        |
| --------------------------------- | ------------------------------------------------------------------- |
| `rasterize(opts)`                 | Sample `silhouette`/`shade` into a 1-bit `Grid` via ordered dither. |
| `gridToSvg(grid, region?, opts?)` | Encode a grid (or a vertical band) as RLE-path SVG.                 |
| `slice(grid, cuts, opts?)`        | Render each `Cut` to its own `Piece`.                               |
| `BAYER8`, `threshold`             | The default 8×8 matrix and its threshold function.                  |
| `clamp`, `lerp`, `smoothstep`     | Shader-authoring helpers.                                           |
| `render`, `checkTiling`           | Re-exported here too, so `doric/core` is a superset.                |

```ts
import { render } from "doric"; // facade
import { rasterize, clamp } from "doric/core"; // primitives + shader helpers
```

`Silhouette = (y) => number` is half-width as a fraction of width (0 … 0.5), centered at `u = 0.5`.
`Shade = (u, y, hw) => number` is brightness ∈ [0, 1]; `hw` is `silhouette(y)`.
Both take normalized coordinates in [0, 1].

## Develop

```bash
pnpm install
pnpm typecheck   # tsc, no emit
pnpm test        # node:test
pnpm build       # emit dist/ (js + d.ts)
```

## License

MIT © Luiz Nickel
