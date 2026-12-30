import assert from 'node:assert/strict'
import fsPromises from 'node:fs/promises'
import { describe, it } from 'node:test'

import { Encoder, Decoder, encode, decode } from '../src/index.js'

describe('index.js', () => {
  describe('simple success cases', () => {
    it('simplest', () => {
      assert.equal(encode(new Uint8Array([0x14, 0x28, 0x57])), '㱋𰾪')
      assert.deepEqual(decode('㱋𰾪'), new Uint8Array([0x14, 0x28, 0x57]))
    })

    it('zeroes', () => {
      const zeroes = []
      for (let i = 0; i < 1_024; i++) {
        const uint8Array = new Uint8Array(zeroes)
        assert.deepEqual(decode(encode(uint8Array)), uint8Array)
        zeroes.push(0x00)
      }
    })

    it('ones', () => {
      const ones = []
      for (let i = 0; i < 1_024; i++) {
        const uint8Array = new Uint8Array(ones)
        assert.deepEqual(decode(encode(uint8Array)), uint8Array)
        ones.push(0xFF)
      }
    })

    it('Encoder', () => {
      const encoder = new Encoder()
      assert.deepEqual(encoder.write(new Uint8Array(4)), '$')
      assert.deepEqual(encoder.write(new Uint8Array(4)), '$$')
      assert.deepEqual(encoder.end(new Uint8Array(3)), '$$𰺊')

      // check reusability
      assert.deepEqual(encoder.write(new Uint8Array(3)), '$')
      assert.deepEqual(encoder.write(new Uint8Array(8)), '$$$$')
      assert.deepEqual(encoder.end(), '𰺊')
    })

    it('Decoder', () => {
      const decoder = new Decoder()
      assert.deepEqual(decoder.write('$$'), new Uint8Array(4))
      assert.deepEqual(decoder.write('$$'), new Uint8Array(4))
      assert.deepEqual(decoder.end('$𰺊'), new Uint8Array(3))

      // check reusability
      assert.deepEqual(decoder.write('$'), new Uint8Array(2))
      assert.deepEqual(decoder.write('$$$$𰺊'), new Uint8Array(9))
      assert.deepEqual(decoder.end(), new Uint8Array())
    })

    it('JPG', async () => {
      const original = await fsPromises.readFile('./test/rejected-image-lenna-800x450.jpg')
      const encoded = await fsPromises.readFile('./test/rejected-image-lenna-800x540.base131072', 'utf8')

      assert.equal(encode(original), encoded)
      assert.deepEqual(Buffer.from(decode(encoded)), original)
    })
  })

  describe('decoding failure cases', () => {
    it('unrecognised code point', () => {
      assert.throws(() => decode(' '), Error('unrecognised code point'))
    })

    it('padding character mid-string', () => {
      assert.throws(() => decode('$$$$$$$𰹋$'), Error('padding character mid-string'))
    })

    it('padding problems', () => {
      assert.deepEqual(decode(''), new Uint8Array(0))
      assert.deepEqual(decode('𰹌'), new Uint8Array(1))
      assert.deepEqual(decode('+'), new Uint8Array(2))
      assert.deepEqual(decode('$𰹎'), new Uint8Array(3))
      assert.deepEqual(decode('$1'), new Uint8Array(4))
      assert.deepEqual(decode('$$𰹒'), new Uint8Array(5))
      assert.deepEqual(decode('$$5'), new Uint8Array(6))
      assert.deepEqual(decode('$$$𰹚'), new Uint8Array(7))
      assert.deepEqual(decode('$$$A'), new Uint8Array(8))
      assert.deepEqual(decode('$$$$𰹪'), new Uint8Array(9))
      assert.deepEqual(decode('$$$$Q'), new Uint8Array(10))
      assert.deepEqual(decode('$$$$$𰺊'), new Uint8Array(11))
      assert.deepEqual(decode('$$$$$u'), new Uint8Array(12))
      assert.deepEqual(decode('$$$$$$𰻊'), new Uint8Array(13))
      assert.deepEqual(decode('$$$$$$ƕ'), new Uint8Array(14))
      assert.deepEqual(decode('$$$$$$$𱁋'), new Uint8Array(15))
      assert.deepEqual(decode('$$$$$$$𰹋'), new Uint8Array(16))
      assert.deepEqual(decode('$$$$$$$$'), new Uint8Array(17))

      assert.throws(() => decode('𱁋'), Error('wrong padding character'))
      assert.throws(() => decode('𰹋'), Error('padding mismatch'))
      assert.throws(() => decode('$'), Error('padding mismatch'))
      assert.throws(() => decode('$𱁋'), Error('wrong padding character'))
      assert.throws(() => decode('$𰹋'), Error('padding mismatch'))
      assert.throws(() => decode('$$'), Error('padding mismatch'))
      assert.throws(() => decode('$$𱁋'), Error('wrong padding character'))
      assert.throws(() => decode('$$𰹋'), Error('padding mismatch'))
      assert.throws(() => decode('$$$'), Error('padding mismatch'))
      assert.throws(() => decode('$$$𱁋'), Error('wrong padding character'))
      assert.throws(() => decode('$$$𰹋'), Error('padding mismatch'))
      assert.throws(() => decode('$$$$'), Error('padding mismatch'))
      assert.throws(() => decode('$$$$𱁋'), Error('wrong padding character'))
      assert.throws(() => decode('$$$$𰹋'), Error('padding mismatch'))
      assert.throws(() => decode('$$$$$'), Error('padding mismatch'))
      assert.throws(() => decode('$$$$$𱁋'), Error('wrong padding character'))
      assert.throws(() => decode('$$$$$𰹋'), Error('padding mismatch'))
      assert.throws(() => decode('$$$$$$'), Error('padding mismatch'))
      assert.throws(() => decode('$$$$$$𱁋'), Error('wrong padding character'))
      assert.throws(() => decode('$$$$$$𰹋'), Error('padding mismatch'))
      assert.throws(() => decode('$$$$$$$'), Error('padding mismatch'))
    })

    it('Decoder continuing after being done', () => {
      const decoder = new Decoder()
      assert.deepEqual(decoder.write('$$𰹒'), new Uint8Array(5))
      assert.throws(() => decoder.write('$$$$$$$$'), Error('padding character mid-string'))
    })
  })
})
