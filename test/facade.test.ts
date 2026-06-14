import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as facade from '../src/index.ts'
import * as core from '../src/core.ts'

const PRIMITIVES = ['rasterize', 'gridToSvg', 'slice', 'BAYER8', 'threshold', 'clamp', 'lerp', 'smoothstep']

test('the default entry exposes only the high-level facade', () => {
  assert.equal(typeof facade.render, 'function')
  assert.equal(typeof facade.checkTiling, 'function')
  for (const name of PRIMITIVES) {
    assert.ok(!(name in facade), `doric should not export low-level "${name}" — that lives in doric/core`)
  }
})

test('the core entry exposes the full kit', () => {
  for (const name of [...PRIMITIVES, 'render', 'checkTiling']) {
    assert.ok(name in core, `doric/core should export "${name}"`)
  }
})
