/*
  This module's purpose is to generate 131,586 "safe" <https://qntm.org/safe>
  Unicode code points suitable for use in the Base131072 encoding.
*/

import fs from 'node:fs/promises'
import os from 'node:os'

import SafeCodePoint from 'safe-code-point'

const safeCodePoint = await SafeCodePoint('18.0.0')

const strs = []

let codePoint = 0
for (const needed of [1 << 17, 1 << 9, 1 << 1]) {
  let str = []
  for (let i = 0; i < needed; i++, codePoint++) {
    while (!safeCodePoint(codePoint)) {
      codePoint++
    }
    str += String.fromCodePoint(codePoint)
  }
  strs.push(str)
}

let inputBits = 0
let outputUtf8Bytes = 0
let outputUtf16Bytes = 0
let outputUtf32Bytes = 0
for (const chr of strs[0]) {
  inputBits += 17
  const codePoint = chr.codePointAt(0)
  if (codePoint <= 0x007F) {
    outputUtf8Bytes++
    outputUtf16Bytes += 2
    outputUtf32Bytes += 4
  } else if (codePoint <= 0x07FF) {
    outputUtf8Bytes += 2
    outputUtf16Bytes += 2
    outputUtf32Bytes += 4
  } else if (codePoint <= 0xFFFF) {
    outputUtf8Bytes += 3
    outputUtf16Bytes += 2
    outputUtf32Bytes += 4
  } else {
    outputUtf8Bytes += 4
    outputUtf16Bytes += 4
    outputUtf32Bytes += 4
  }
}

console.log('UTF-8 efficiency', inputBits / (outputUtf8Bytes * 8))
console.log('UTF-16 efficiency', inputBits / (outputUtf16Bytes * 8))
console.log('UTF-32 efficiency', inputBits / (outputUtf32Bytes * 8))

const chunk = (str, n) => {
  const chunks = []
  let chunk = ''
  let i = 0
  for (const chr of str) {
    chunk += chr
    i++
    if (i === n) {
      chunks.push(chunk)
      chunk = ''
      i = 0
    }
  }
  if (chunk !== '') {
    chunks.push(chunk)
  }
  return chunks
}

const str = `// Generated. Do not modify by hand
export const ENCODE_17 = [
${chunk(strs[0], 32).map(chunk => `  ...${JSON.stringify(chunk)}`).join(`,
`)}
]
export const ENCODE_9 = [
${chunk(strs[1], 32).map(chunk => `  ...${JSON.stringify(chunk)}`).join(`,
`)}
]
export const ENCODE_1 = [
${chunk(strs[2], 32).map(chunk => `  ...${JSON.stringify(chunk)}`).join(`,
`)}
]
`.replaceAll('\n', os.EOL)

await fs.writeFile('./src/generated.js', str)
