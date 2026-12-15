import assert from 'node:assert'
import { describe, it } from 'mocha'
import { codepointses } from '../scripts/gen.js'

describe('gen', () => {
  it('works', () => {
    assert.strictEqual(codepointses[0].length, 131_072)
    assert.strictEqual(codepointses[1].length, 512)
    assert.strictEqual(codepointses[2].length, 2)
  })
})
