import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { ENCODE_17, ENCODE_9, ENCODE_1 } from '../src/generated.js'

describe('generated.js', () => {
  it('works', () => {
    assert.strictEqual([...ENCODE_17].length, 131_072)
    assert.strictEqual([...ENCODE_9].length, 512)
    assert.strictEqual([...ENCODE_1].length, 2)
  })
})
