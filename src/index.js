import { ENCODE_17, ENCODE_9, ENCODE_1 } from './generated.js'

const DECODE_17 = {}
ENCODE_17.forEach((chr, uint17) => {
  DECODE_17[chr] = uint17
})
const DECODE_9 = {}
ENCODE_9.forEach((chr, uint9) => {
  DECODE_9[chr] = uint9
})
const DECODE_1 = {}
ENCODE_1.forEach((chr, uint1) => {
  DECODE_1[chr] = uint1
})

class ChrsEncoder {
  #uint8Buffer = Array(17).fill(0)
  #i = 0

  // Ingest the entire `Uint8Array` but only return string data for the completed uint17s
  // Keep the rest in the buffer
  write (uint8Array) {
    const chrs = []

    // aaaaaaaabbbbbbbbccccccccddddddddeeeeeeeeffffffffgggggggghhhhhhhhiiiiiiiijjjjjjjjkkkkkkkkllllllllmmmmmmmmnnnnnnnnooooooooppppppppqqqqqqqq
    // AAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDEEEEEEEEEEEEEEEEEFFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGGHHHHHHHHHHHHHHHHH
    for (const uint8 of uint8Array) {
      this.#uint8Buffer[this.#i++] = uint8
      switch (this.#i) {
        case 3: {
          chrs.push(ENCODE_17[((this.#uint8Buffer[0] << 9) | (this.#uint8Buffer[1] << 1) | (this.#uint8Buffer[2] >> 7)) & 0b11111111111111111])
          break
        }
        case 5: {
          chrs.push(ENCODE_17[((this.#uint8Buffer[2] << 10) | (this.#uint8Buffer[3] << 2) | (this.#uint8Buffer[4] >> 6)) & 0b11111111111111111])
          break
        }
        case 7: {
          chrs.push(ENCODE_17[((this.#uint8Buffer[4] << 11) | (this.#uint8Buffer[5] << 3) | (this.#uint8Buffer[6] >> 5)) & 0b11111111111111111])
          break
        }
        case 9: {
          chrs.push(ENCODE_17[((this.#uint8Buffer[6] << 12) | (this.#uint8Buffer[7] << 4) | (this.#uint8Buffer[8] >> 4)) & 0b11111111111111111])
          break
        }
        case 11: {
          chrs.push(ENCODE_17[((this.#uint8Buffer[8] << 13) | (this.#uint8Buffer[9] << 5) | (this.#uint8Buffer[10] >> 3)) & 0b11111111111111111])
          break
        }
        case 13: {
          chrs.push(ENCODE_17[((this.#uint8Buffer[10] << 14) | (this.#uint8Buffer[11] << 6) | (this.#uint8Buffer[12] >> 2)) & 0b11111111111111111])
          break
        }
        case 15: {
          chrs.push(ENCODE_17[((this.#uint8Buffer[12] << 15) | (this.#uint8Buffer[13] << 7) | (this.#uint8Buffer[14] >> 1)) & 0b11111111111111111])
          break
        }
        case 17: {
          chrs.push(ENCODE_17[((this.#uint8Buffer[14] << 16) | (this.#uint8Buffer[15] << 8) | this.#uint8Buffer[16]) & 0b11111111111111111])
          this.#i = 0
          break
        }
      }
    }

    return chrs
  }

  end (uint8Array) {
    const chrs = uint8Array === undefined ? [] : this.write(uint8Array)

    // What remains in `this.#uint8Buffer` but is not yet appended to the string?
    // Pipes indicate (1) end of bits already written out and (2) position of `this.#i`
    switch (this.#i) {
      case 0: {
        // do nothing
        break
      }
      case 1: {
        // |aaaaaaaa|
        // |YYYYYYYY|Y (Y is padded with 0b1)
        chrs.push(ENCODE_9[((this.#uint8Buffer[0] << 1) | 0b1) & 0b111111111])
        break
      }
      case 2: {
        // |aaaaaaaabbbbbbbb|
        // |AAAAAAAAAAAAAAAA|A (A is padded with 0b1)
        chrs.push(ENCODE_17[((this.#uint8Buffer[0] << 9) | (this.#uint8Buffer[1] << 1) | 0b1) & 0b11111111111111111])
        break
      }
      case 3: {
        // aaaaaaaabbbbbbbbc|ccccccc|
        // AAAAAAAAAAAAAAAAA|YYYYYYY|YY (Y is padded with 0b11)
        chrs.push(ENCODE_9[((this.#uint8Buffer[2] << 2) | 0b11) & 0b111111111])
        break
      }
      case 4: {
        // aaaaaaaabbbbbbbb|ccccccccdddddddd|
        // AAAAAAAAAAAAAAAA|ABBBBBBBBBBBBBBB|BB (B is padded with 0b11)
        chrs.push(ENCODE_17[((this.#uint8Buffer[2] << 10) | (this.#uint8Buffer[3] << 2) | 0b11) & 0b11111111111111111])
        break
      }
      case 5: {
        // aaaaaaaabbbbbbbbccccccccddddddddee|eeeeee|
        // AAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBB|YYYYYY|YYY (Y is padded with 0b111)
        chrs.push(ENCODE_9[((this.#uint8Buffer[4] << 3) | 0b111) & 0b111111111])
        break
      }
      case 6: {
        // aaaaaaaabbbbbbbbccccccccddddddddee|eeeeeeffffffff|
        // AAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBB|CCCCCCCCCCCCCC|CCC (C is padded with 0b111)
        chrs.push(ENCODE_17[((this.#uint8Buffer[4] << 11) | (this.#uint8Buffer[5] << 3) | 0b111) & 0b11111111111111111])
        break
      }
      case 7: {
        // aaaaaaaabbbbbbbbccccccccddddddddeeeeeeeeffffffffggg|ggggg|
        // AAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCC|YYYYY|YYYY (Y is padded with 0b1111)
        chrs.push(ENCODE_9[((this.#uint8Buffer[6] << 4) | 0b1111) & 0b111111111])
        break
      }
      case 8: {
        // aaaaaaaabbbbbbbbccccccccddddddddeeeeeeeeffffffffggg|ggggghhhhhhhh|
        // AAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCC|DDDDDDDDDDDDD|DDDD (D is padded with 0b1111)
        chrs.push(ENCODE_17[((this.#uint8Buffer[6] << 12) | (this.#uint8Buffer[7] << 4) | 0b1111) & 0b11111111111111111])
        break
      }
      case 9: {
        // aaaaaaaabbbbbbbbccccccccddddddddeeeeeeeeffffffffgggggggghhhhhhhhiiii|iiii|
        // AAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDD|YYYY|YYYYY (Y is padded with 0b11111)
        chrs.push(ENCODE_9[((this.#uint8Buffer[8] << 5) | 0b11111) & 0b111111111])
        break
      }
      case 10: {
        // aaaaaaaabbbbbbbbccccccccddddddddeeeeeeeeffffffffgggggggghhhhhhhhiiii|iiiijjjjjjjj|
        // AAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDD|EEEEEEEEEEEE|EEEEE (E is padded with 0b11111)
        chrs.push(ENCODE_17[((this.#uint8Buffer[8] << 13) | (this.#uint8Buffer[9] << 5) | 0b11111) & 0b11111111111111111])
        break
      }
      case 11: {
        // aaaaaaaabbbbbbbbccccccccddddddddeeeeeeeeffffffffgggggggghhhhhhhhiiiiiiiijjjjjjjjkkkkk|kkk|
        // AAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDEEEEEEEEEEEEEEEEE|YYY|YYYYYY (Y is padded with 0b111111)
        chrs.push(ENCODE_9[((this.#uint8Buffer[10] << 6) | 0b111111) & 0b111111111])
        break
      }
      case 12: {
        // aaaaaaaabbbbbbbbccccccccddddddddeeeeeeeeffffffffgggggggghhhhhhhhiiiiiiiijjjjjjjjkkkkk|kkkllllllll|
        // AAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDEEEEEEEEEEEEEEEEE|FFFFFFFFFFF|FFFFFF (F is padded with 0b111111)
        chrs.push(ENCODE_17[((this.#uint8Buffer[10] << 14) | (this.#uint8Buffer[11] << 6) | 0b111111) & 0b11111111111111111])
        break
      }
      case 13: {
        // aaaaaaaabbbbbbbbccccccccddddddddeeeeeeeeffffffffgggggggghhhhhhhhiiiiiiiijjjjjjjjkkkkkkkkllllllllmmmmmm|mm|
        // AAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDEEEEEEEEEEEEEEEEEFFFFFFFFFFFFFFFFF|YY|YYYYYYY (Y is padded with 0b1111111)
        chrs.push(ENCODE_9[((this.#uint8Buffer[12] << 7) | 0b1111111) & 0b111111111])
        break
      }
      case 14: {
        // aaaaaaaabbbbbbbbccccccccddddddddeeeeeeeeffffffffgggggggghhhhhhhhiiiiiiiijjjjjjjjkkkkkkkkllllllllmmmmmm|mmnnnnnnnn|
        // AAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDEEEEEEEEEEEEEEEEEFFFFFFFFFFFFFFFFF|GGGGGGGGGG|GGGGGGG (G is padded with 0b1111111)
        chrs.push(ENCODE_17[((this.#uint8Buffer[12] << 15) | (this.#uint8Buffer[13] << 7) | 0b1111111) & 0b11111111111111111])
        break
      }
      case 15: {
        // aaaaaaaabbbbbbbbccccccccddddddddeeeeeeeeffffffffgggggggghhhhhhhhiiiiiiiijjjjjjjjkkkkkkkkllllllllmmmmmmmmnnnnnnnnooooooo|o|
        // AAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDEEEEEEEEEEEEEEEEEFFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGG|Z|
        chrs.push(ENCODE_1[this.#uint8Buffer[14] & 0b1])
        break
      }
      case 16: {
        // aaaaaaaabbbbbbbbccccccccddddddddeeeeeeeeffffffffgggggggghhhhhhhhiiiiiiiijjjjjjjjkkkkkkkkllllllllmmmmmmmmnnnnnnnnooooooo|opppppppp|
        // AAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDEEEEEEEEEEEEEEEEEFFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGG|YYYYYYYYY|
        chrs.push(ENCODE_9[((this.#uint8Buffer[14] << 8) | this.#uint8Buffer[15]) & 0b111111111])
        break
      }
    }

    // Reset for reuse
    this.#uint8Buffer.fill(0)
    this.#i = 0

    return chrs
  }
}

// Works with an `Array` of uint8s, not to be confused with a real `Uint8Array` object
class Uint8sDecoder {
  #uint17Buffer = Array(8).fill(0)
  #i = 0
  #uint9 = -1
  #uint1 = -1

  // Ingest the entire string but only return an array of completed uint8s
  // Keep the rest in the buffer
  write (str) {
    const uint8s = []

    // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbcccccccccccccccccdddddddddddddddddeeeeeeeeeeeeeeeeefffffffffffffffffggggggggggggggggghhhhhhhhhhhhhhhhh
    // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDDEEEEEEEEFFFFFFFFGGGGGGGGHHHHHHHHIIIIIIIIJJJJJJJJKKKKKKKKLLLLLLLLMMMMMMMMNNNNNNNNOOOOOOOOPPPPPPPPQQQQQQQQ
    const iterator = str[Symbol.iterator]()
    for (const chr of iterator) {
      const uint17 = DECODE_17[chr]

      if (uint17 === undefined) {
        const uint9 = DECODE_9[chr]
        if (uint9 === undefined) {
          const uint1 = DECODE_1[chr]
          if (uint1 === undefined) {
            throw Error('unrecognised code point')
          }
          this.#uint1 = uint1
        } else {
          this.#uint9 = uint9
        }
        if (!iterator.next().done) {
          throw Error('padding character mid-string')
        }
        break
      }

      this.#uint17Buffer[this.#i++] = uint17
      switch (this.#i) {
        case 1: {
          uint8s.push((this.#uint17Buffer[0] >> 9) & 0b11111111)
          uint8s.push((this.#uint17Buffer[0] >> 1) & 0b11111111)
          break
        }
        case 2: {
          uint8s.push(((this.#uint17Buffer[0] << 7) | (this.#uint17Buffer[1] >> 10)) & 0b11111111)
          uint8s.push((this.#uint17Buffer[1] >> 2) & 0b11111111)
          break
        }
        case 3: {
          uint8s.push(((this.#uint17Buffer[1] << 6) | (this.#uint17Buffer[2] >> 11)) & 0b11111111)
          uint8s.push((this.#uint17Buffer[2] >> 3) & 0b11111111)
          break
        }
        case 4: {
          uint8s.push(((this.#uint17Buffer[2] << 5) | (this.#uint17Buffer[3] >> 12)) & 0b11111111)
          uint8s.push((this.#uint17Buffer[3] >> 4) & 0b11111111)
          break
        }
        case 5: {
          uint8s.push(((this.#uint17Buffer[3] << 4) | (this.#uint17Buffer[4] >> 13)) & 0b11111111)
          uint8s.push((this.#uint17Buffer[4] >> 5) & 0b11111111)
          break
        }
        case 6: {
          uint8s.push(((this.#uint17Buffer[4] << 3) | (this.#uint17Buffer[5] >> 14)) & 0b11111111)
          uint8s.push((this.#uint17Buffer[5] >> 6) & 0b11111111)
          break
        }
        case 7: {
          uint8s.push(((this.#uint17Buffer[5] << 2) | (this.#uint17Buffer[6] >> 15)) & 0b11111111)
          uint8s.push((this.#uint17Buffer[6] >> 7) & 0b11111111)
          break
        }
        case 8: {
          uint8s.push(((this.#uint17Buffer[6] << 1) | (this.#uint17Buffer[7] >> 16)) & 0b11111111)
          uint8s.push((this.#uint17Buffer[7] >> 8) & 0b11111111)
          uint8s.push(this.#uint17Buffer[7] & 0b11111111)
          this.#i = 0
          break
        }
      }
    }

    return uint8s
  }

  end (str) {
    const uint8s = str === undefined ? [] : this.write(str)

    // Now, what about the remaining uint17s and padding?
    // Pipe indicates location of bits already written out
    switch (this.#i) {
      case 0: {
        if (this.#uint9 === -1) {
          if (this.#uint1 === -1) {
            // Do nothing
          } else {
            throw Error('wrong padding character')
          }
        } else {
          // |yyyyyyyyy (y is padded with 0b1)
          // |AAAAAAAA
          uint8s.push((this.#uint9 >> 1) & 0b11111111)
          if ((this.#uint9 & 0b000000001) === 0b000000001) {
            // OK
          } else {
            throw Error('padding mismatch')
          }
        }
        break
      }
      case 1: {
        if (this.#uint9 === -1) {
          if (this.#uint1 === -1) {
            // aaaaaaaaaaaaaaaa|a (a is padded with 0b1)
            // AAAAAAAABBBBBBBB|
            if ((this.#uint17Buffer[0] & 0b00000000000000001) === 0b00000000000000001) {
              // OK
            } else {
              throw Error('padding mismatch')
            }
          } else {
            throw Error('wrong padding character')
          }
        } else {
          // aaaaaaaaaaaaaaaa|ayyyyyyyyy (y is padded with 0b11)
          // AAAAAAAABBBBBBBB|CCCCCCCC
          uint8s.push(((this.#uint17Buffer[0] << 7) | (this.#uint9 >> 2)) & 0b11111111)
          if ((this.#uint9 & 0b000000011) === 0b000000011) {
            // OK
          } else {
            throw Error('padding mismatch')
          }
        }
        break
      }
      case 2: {
        if (this.#uint9 === -1) {
          if (this.#uint1 === -1) {
            // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbb|bb (b is padded with 0b11)
            // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDD|
            if ((this.#uint17Buffer[1] & 0b00000000000000011) === 0b00000000000000011) {
              // OK
            } else {
              throw Error('padding mismatch')
            }
          } else {
            throw Error('wrong padding character')
          }
        } else {
          // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbb|bbyyyyyyyyy (y is padded with 0b111)
          // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDD|EEEEEEEE
          uint8s.push(((this.#uint17Buffer[1] << 6) | (this.#uint9 >> 3)) & 0b11111111)
          if ((this.#uint9 & 0b000000111) === 0b000000111) {
            // OK
          } else {
            throw Error('padding mismatch')
          }
        }
        break
      }
      case 3: {
        if (this.#uint9 === -1) {
          if (this.#uint1 === -1) {
            // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbcccccccccccccc|ccc (c is padded with 0b111)
            // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDDEEEEEEEEFFFFFFFF|
            if ((this.#uint17Buffer[2] & 0b00000000000000111) === 0b00000000000000111) {
              // OK
            } else {
              throw Error('padding mismatch')
            }
          } else {
            throw Error('wrong padding character')
          }
        } else {
          // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbcccccccccccccc|cccyyyyyyyyy (y is padded with 0b1111)
          // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDDEEEEEEEEFFFFFFFF|GGGGGGGG
          uint8s.push(((this.#uint17Buffer[2] << 5) | (this.#uint9 >> 4)) & 0b11111111)
          if ((this.#uint9 & 0b000001111) === 0b000001111) {
            // OK
          } else {
            throw Error('padding mismatch')
          }
        }
        break
      }
      case 4: {
        if (this.#uint9 === -1) {
          if (this.#uint1 === -1) {
            // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbcccccccccccccccccddddddddddddd|dddd (d is padded with 0b1111)
            // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDDEEEEEEEEFFFFFFFFGGGGGGGGHHHHHHHH|
            if ((this.#uint17Buffer[3] & 0b00000000000001111) === 0b00000000000001111) {
              // OK
            } else {
              throw Error('padding mismatch')
            }
          } else {
            throw Error('wrong padding character')
          }
        } else {
          // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbcccccccccccccccccddddddddddddd|ddddyyyyyyyyy (y is padded with 0b11111)
          // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDDEEEEEEEEFFFFFFFFGGGGGGGGHHHHHHHH|IIIIIIII
          uint8s.push(((this.#uint17Buffer[3] << 4) | (this.#uint9 >> 5)) & 0b11111111)
          if ((this.#uint9 & 0b000011111) === 0b000011111) {
            // OK
          } else {
            throw Error('padding mismatch')
          }
        }
        break
      }
      case 5: {
        if (this.#uint9 === -1) {
          if (this.#uint1 === -1) {
            // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbcccccccccccccccccdddddddddddddddddeeeeeeeeeeee|eeeee (e is padded with 0b11111)
            // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDDEEEEEEEEFFFFFFFFGGGGGGGGHHHHHHHHIIIIIIIIJJJJJJJJ|
            if ((this.#uint17Buffer[4] & 0b00000000000011111) === 0b00000000000011111) {
              // OK
            } else {
              throw Error('padding mismatch')
            }
          } else {
            throw Error('wrong padding character')
          }
        } else {
          // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbcccccccccccccccccdddddddddddddddddeeeeeeeeeeee|eeeeeyyyyyyyyy (y is padded with 0b111111)
          // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDDEEEEEEEEFFFFFFFFGGGGGGGGHHHHHHHHIIIIIIIIJJJJJJJJ|KKKKKKKK
          uint8s.push(((this.#uint17Buffer[4] << 3) | (this.#uint9 >> 6)) & 0b11111111)
          if ((this.#uint9 & 0b000111111) === 0b000111111) {
            // OK
          } else {
            throw Error('padding mismatch')
          }
        }
        break
      }
      case 6: {
        if (this.#uint9 === -1) {
          if (this.#uint1 === -1) {
            // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbcccccccccccccccccdddddddddddddddddeeeeeeeeeeeeeeeeefffffffffff|ffffff (f is padded with 0b111111)
            // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDDEEEEEEEEFFFFFFFFGGGGGGGGHHHHHHHHIIIIIIIIJJJJJJJJKKKKKKKKLLLLLLLL|
            if ((this.#uint17Buffer[5] & 0b00000000000111111) === 0b00000000000111111) {
              // OK
            } else {
              throw Error('padding mismatch')
            }
          } else {
            throw Error('wrong padding character')
          }
        } else {
          // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbcccccccccccccccccdddddddddddddddddeeeeeeeeeeeeeeeeefffffffffff|ffffffyyyyyyyyy (y is padded with 0b1111111)
          // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDDEEEEEEEEFFFFFFFFGGGGGGGGHHHHHHHHIIIIIIIIJJJJJJJJKKKKKKKKLLLLLLLL|MMMMMMMM
          uint8s.push(((this.#uint17Buffer[5] << 2) | (this.#uint9 >> 7)) & 0b11111111)
          if ((this.#uint9 & 0b001111111) === 0b001111111) {
            // OK
          } else {
            throw Error('padding mismatch')
          }
        }
        break
      }
      case 7: {
        if (this.#uint9 === -1) {
          if (this.#uint1 === -1) {
            // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbcccccccccccccccccdddddddddddddddddeeeeeeeeeeeeeeeeefffffffffffffffffgggggggggg|ggggggg (g is padded with 0b1111111)
            // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDDEEEEEEEEFFFFFFFFGGGGGGGGHHHHHHHHIIIIIIIIJJJJJJJJKKKKKKKKLLLLLLLLMMMMMMMMNNNNNNNN|
            if ((this.#uint17Buffer[6] & 0b00000000001111111) === 0b00000000001111111) {
              // OK
            } else {
              throw Error('padding mismatch')
            }
          } else {
            // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbcccccccccccccccccdddddddddddddddddeeeeeeeeeeeeeeeeefffffffffffffffffgggggggggg|gggggggz
            // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDDEEEEEEEEFFFFFFFFGGGGGGGGHHHHHHHHIIIIIIIIJJJJJJJJKKKKKKKKLLLLLLLLMMMMMMMMNNNNNNNN|OOOOOOOO
            uint8s.push(((this.#uint17Buffer[6] << 1) | this.#uint1) & 0b11111111)
          }
        } else {
          // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbcccccccccccccccccdddddddddddddddddeeeeeeeeeeeeeeeeefffffffffffffffffgggggggggg|gggggggyyyyyyyyy
          // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDDEEEEEEEEFFFFFFFFGGGGGGGGHHHHHHHHIIIIIIIIJJJJJJJJKKKKKKKKLLLLLLLLMMMMMMMMNNNNNNNN|OOOOOOOOPPPPPPPP
          uint8s.push(((this.#uint17Buffer[6] << 1) | (this.#uint9 >> 8)) & 0b11111111)
          uint8s.push(this.#uint9 & 0b11111111)
        }
        break
      }
    }

    // Reset for reuse
    this.#uint17Buffer.fill(0)
    this.#i = 0
    this.#uint9 = -1
    this.#uint1 = -1

    return uint8s
  }
}

export class Encoder {
  #chrsEncoder = new ChrsEncoder()

  write (uint8Array) {
    return this.#chrsEncoder.write(uint8Array).join('')
  }

  end (uint8Array) {
    return this.#chrsEncoder.end(uint8Array).join('')
  }
}

export class Decoder {
  #uint8sDecoder = new Uint8sDecoder()

  write (str) {
    return new Uint8Array(this.#uint8sDecoder.write(str))
  }

  end (str) {
    return new Uint8Array(this.#uint8sDecoder.end(str))
  }
}

export const encode = uint8Array => new Encoder().end(uint8Array)
export const decode = str => new Decoder().end(str)
