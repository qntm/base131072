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
  #aaaaaaaa = 0
  #bbbbbbbb = 0
  #cccccccc = 0
  #dddddddd = 0
  #eeeeeeee = 0
  #ffffffff = 0
  #gggggggg = 0
  #hhhhhhhh = 0
  #iiiiiiii = 0
  #jjjjjjjj = 0
  #kkkkkkkk = 0
  #llllllll = 0
  #mmmmmmmm = 0
  #nnnnnnnn = 0
  #oooooooo = 0
  #pppppppp = 0
  #qqqqqqqq = 0
  #i = 0

  // Ingest the entire `Uint8Array` but only return string data for the completed uint17s
  // Keep the rest in the buffer
  write (uint8Array) {
    const chrs = []

    // aaaaaaaabbbbbbbbccccccccddddddddeeeeeeeeffffffffgggggggghhhhhhhhiiiiiiiijjjjjjjjkkkkkkkkllllllllmmmmmmmmnnnnnnnnooooooooppppppppqqqqqqqq
    // AAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDEEEEEEEEEEEEEEEEEFFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGGHHHHHHHHHHHHHHHHH
    for (const uint8 of uint8Array) {
      switch (this.#i) {
        case 0: {
          this.#aaaaaaaa = uint8
          break
        }
        case 1: {
          this.#bbbbbbbb = uint8
          break
        }
        case 2: {
          this.#cccccccc = uint8
          const aaaaaaaaaaaaaaaaa = ((this.#aaaaaaaa << 9) | (this.#bbbbbbbb << 1) | (this.#cccccccc >> 7)) & 0b11111111111111111
          chrs.push(ENCODE_17[aaaaaaaaaaaaaaaaa])
          break
        }
        case 3: {
          this.#dddddddd = uint8
          break
        }
        case 4: {
          this.#eeeeeeee = uint8
          const bbbbbbbbbbbbbbbbb = ((this.#cccccccc << 10) | (this.#dddddddd << 2) | (this.#eeeeeeee >> 6)) & 0b11111111111111111
          chrs.push(ENCODE_17[bbbbbbbbbbbbbbbbb])
          break
        }
        case 5: {
          this.#ffffffff = uint8
          break
        }
        case 6: {
          this.#gggggggg = uint8
          const ccccccccccccccccc = ((this.#eeeeeeee << 11) | (this.#ffffffff << 3) | (this.#gggggggg >> 5)) & 0b11111111111111111
          chrs.push(ENCODE_17[ccccccccccccccccc])
          break
        }
        case 7: {
          this.#hhhhhhhh = uint8
          break
        }
        case 8: {
          this.#iiiiiiii = uint8
          const ddddddddddddddddd = ((this.#gggggggg << 12) | (this.#hhhhhhhh << 4) | (this.#iiiiiiii >> 4)) & 0b11111111111111111
          chrs.push(ENCODE_17[ddddddddddddddddd])
          break
        }
        case 9: {
          this.#jjjjjjjj = uint8
          break
        }
        case 10: {
          this.#kkkkkkkk = uint8
          const eeeeeeeeeeeeeeeee = ((this.#iiiiiiii << 13) | (this.#jjjjjjjj << 5) | (this.#kkkkkkkk >> 3)) & 0b11111111111111111
          chrs.push(ENCODE_17[eeeeeeeeeeeeeeeee])
          break
        }
        case 11: {
          this.#llllllll = uint8
          break
        }
        case 12: {
          this.#mmmmmmmm = uint8
          const fffffffffffffffff = ((this.#kkkkkkkk << 14) | (this.#llllllll << 6) | (this.#mmmmmmmm >> 2)) & 0b11111111111111111
          chrs.push(ENCODE_17[fffffffffffffffff])
          break
        }
        case 13: {
          this.#nnnnnnnn = uint8
          break
        }
        case 14: {
          this.#oooooooo = uint8
          const ggggggggggggggggg = ((this.#mmmmmmmm << 15) | (this.#nnnnnnnn << 7) | (this.#oooooooo >> 1)) & 0b11111111111111111
          chrs.push(ENCODE_17[ggggggggggggggggg])
          break
        }
        case 15: {
          this.#pppppppp = uint8
          break
        }
        case 16: {
          this.#qqqqqqqq = uint8
          const hhhhhhhhhhhhhhhhh = ((this.#oooooooo << 16) | (this.#pppppppp << 8) | this.#qqqqqqqq) & 0b11111111111111111
          chrs.push(ENCODE_17[hhhhhhhhhhhhhhhhh])
          break
        }
      }
      this.#i = (this.#i + 1) % 17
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
        const yyyyyyyyy = ((this.#aaaaaaaa << 1) | 0b1) & 0b111111111
        chrs.push(ENCODE_9[yyyyyyyyy])
        break
      }
      case 2: {
        // |aaaaaaaabbbbbbbb|
        // |AAAAAAAAAAAAAAAA|A (A is padded with 0b1)
        const aaaaaaaaaaaaaaaaa = ((this.#aaaaaaaa << 9) | (this.#bbbbbbbb << 1) | 0b1) & 0b11111111111111111
        chrs.push(ENCODE_17[aaaaaaaaaaaaaaaaa])
        break
      }
      case 3: {
        // aaaaaaaabbbbbbbbc|ccccccc|
        // AAAAAAAAAAAAAAAAA|YYYYYYY|YY (Y is padded with 0b11)
        const yyyyyyyyy = ((this.#cccccccc << 2) | 0b11) & 0b111111111
        chrs.push(ENCODE_9[yyyyyyyyy])
        break
      }
      case 4: {
        // aaaaaaaabbbbbbbb|ccccccccdddddddd|
        // AAAAAAAAAAAAAAAA|ABBBBBBBBBBBBBBB|BB (B is padded with 0b11)
        const bbbbbbbbbbbbbbbbb = ((this.#cccccccc << 10) | (this.#dddddddd << 2) | 0b11) & 0b11111111111111111
        chrs.push(ENCODE_17[bbbbbbbbbbbbbbbbb])
        break
      }
      case 5: {
        // aaaaaaaabbbbbbbbccccccccddddddddee|eeeeee|
        // AAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBB|YYYYYY|YYY (Y is padded with 0b111)
        const yyyyyyyyy = ((this.#eeeeeeee << 3) | 0b111) & 0b111111111
        chrs.push(ENCODE_9[yyyyyyyyy])
        break
      }
      case 6: {
        // aaaaaaaabbbbbbbbccccccccddddddddee|eeeeeeffffffff|
        // AAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBB|CCCCCCCCCCCCCC|CCC (C is padded with 0b111)
        const ccccccccccccccccc = ((this.#eeeeeeee << 11) | (this.#ffffffff << 3) | 0b111) & 0b11111111111111111
        chrs.push(ENCODE_17[ccccccccccccccccc])
        break
      }
      case 7: {
        // aaaaaaaabbbbbbbbccccccccddddddddeeeeeeeeffffffffggg|ggggg|
        // AAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCC|YYYYY|YYYY (Y is padded with 0b1111)
        const yyyyyyyyy = ((this.#gggggggg << 4) | 0b1111) & 0b111111111
        chrs.push(ENCODE_9[yyyyyyyyy])
        break
      }
      case 8: {
        // aaaaaaaabbbbbbbbccccccccddddddddeeeeeeeeffffffffggg|ggggghhhhhhhh|
        // AAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCC|DDDDDDDDDDDDD|DDDD (D is padded with 0b1111)
        const ddddddddddddddddd = ((this.#gggggggg << 12) | (this.#hhhhhhhh << 4) | 0b1111) & 0b11111111111111111
        chrs.push(ENCODE_17[ddddddddddddddddd])
        break
      }
      case 9: {
        // aaaaaaaabbbbbbbbccccccccddddddddeeeeeeeeffffffffgggggggghhhhhhhhiiii|iiii|
        // AAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDD|YYYY|YYYYY (Y is padded with 0b11111)
        const yyyyyyyyy = ((this.#iiiiiiii << 5) | 0b11111) & 0b111111111
        chrs.push(ENCODE_9[yyyyyyyyy])
        break
      }
      case 10: {
        // aaaaaaaabbbbbbbbccccccccddddddddeeeeeeeeffffffffgggggggghhhhhhhhiiii|iiiijjjjjjjj|
        // AAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDD|EEEEEEEEEEEE|EEEEE (E is padded with 0b11111)
        const eeeeeeeeeeeeeeeee = ((this.#iiiiiiii << 13) | (this.#jjjjjjjj << 5) | 0b11111) & 0b11111111111111111
        chrs.push(ENCODE_17[eeeeeeeeeeeeeeeee])
        break
      }
      case 11: {
        // aaaaaaaabbbbbbbbccccccccddddddddeeeeeeeeffffffffgggggggghhhhhhhhiiiiiiiijjjjjjjjkkkkk|kkk|
        // AAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDEEEEEEEEEEEEEEEEE|YYY|YYYYYY (Y is padded with 0b111111)
        const yyyyyyyyy = ((this.#kkkkkkkk << 6) | 0b111111) & 0b111111111
        chrs.push(ENCODE_9[yyyyyyyyy])
        break
      }
      case 12: {
        // aaaaaaaabbbbbbbbccccccccddddddddeeeeeeeeffffffffgggggggghhhhhhhhiiiiiiiijjjjjjjjkkkkk|kkkllllllll|
        // AAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDEEEEEEEEEEEEEEEEE|FFFFFFFFFFF|FFFFFF (F is padded with 0b111111)
        const fffffffffffffffff = ((this.#kkkkkkkk << 14) | (this.#llllllll << 6) | 0b111111) & 0b11111111111111111
        chrs.push(ENCODE_17[fffffffffffffffff])
        break
      }
      case 13: {
        // aaaaaaaabbbbbbbbccccccccddddddddeeeeeeeeffffffffgggggggghhhhhhhhiiiiiiiijjjjjjjjkkkkkkkkllllllllmmmmmm|mm|
        // AAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDEEEEEEEEEEEEEEEEEFFFFFFFFFFFFFFFFF|YY|YYYYYYY (Y is padded with 0b1111111)
        const yyyyyyyyy = ((this.#mmmmmmmm << 7) | 0b1111111) & 0b111111111
        chrs.push(ENCODE_9[yyyyyyyyy])
        break
      }
      case 14: {
        // aaaaaaaabbbbbbbbccccccccddddddddeeeeeeeeffffffffgggggggghhhhhhhhiiiiiiiijjjjjjjjkkkkkkkkllllllllmmmmmm|mmnnnnnnnn|
        // AAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDEEEEEEEEEEEEEEEEEFFFFFFFFFFFFFFFFF|GGGGGGGGGG|GGGGGGG (G is padded with 0b1111111)
        const ggggggggggggggggg = ((this.#mmmmmmmm << 15) | (this.#nnnnnnnn << 7) | 0b1111111) & 0b11111111111111111
        chrs.push(ENCODE_17[ggggggggggggggggg])
        break
      }
      case 15: {
        // aaaaaaaabbbbbbbbccccccccddddddddeeeeeeeeffffffffgggggggghhhhhhhhiiiiiiiijjjjjjjjkkkkkkkkllllllllmmmmmmmmnnnnnnnnooooooo|o|
        // AAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDEEEEEEEEEEEEEEEEEFFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGG|Z|
        const z = this.#oooooooo & 0b1
        chrs.push(ENCODE_1[z])
        break
      }
      case 16: {
        // aaaaaaaabbbbbbbbccccccccddddddddeeeeeeeeffffffffgggggggghhhhhhhhiiiiiiiijjjjjjjjkkkkkkkkllllllllmmmmmmmmnnnnnnnnooooooo|opppppppp|
        // AAAAAAAAAAAAAAAAABBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDEEEEEEEEEEEEEEEEEFFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGG|YYYYYYYYY|
        const yyyyyyyyy = ((this.#oooooooo << 8) | this.#pppppppp) & 0b111111111
        chrs.push(ENCODE_9[yyyyyyyyy])
        break
      }
    }

    // Reset for reuse
    this.#i = 0

    return chrs
  }
}

// Works with an `Array` of uint8s, not to be confused with a real `Uint8Array` object
class Uint8sDecoder {
  #aaaaaaaaaaaaaaaaa = 0
  #bbbbbbbbbbbbbbbbb = 0
  #ccccccccccccccccc = 0
  #ddddddddddddddddd = 0
  #eeeeeeeeeeeeeeeee = 0
  #fffffffffffffffff = 0
  #ggggggggggggggggg = 0
  #hhhhhhhhhhhhhhhhh = 0
  #i = 0
  #pad = false // `true` => we have ingested a padding character, no more input should be received

  // Ingest the entire string but only return an array of known-completed uint8s
  // Keep the rest in the buffer
  write (str) {
    const uint8s = []

    // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbcccccccccccccccccdddddddddddddddddeeeeeeeeeeeeeeeeefffffffffffffffffggggggggggggggggghhhhhhhhhhhhhhhhh
    // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDDEEEEEEEEFFFFFFFFGGGGGGGGHHHHHHHHIIIIIIIIJJJJJJJJKKKKKKKKLLLLLLLLMMMMMMMMNNNNNNNNOOOOOOOOPPPPPPPPQQQQQQQQ
    for (const chr of str) {
      if (this.#pad) {
        throw Error('padding character mid-string')
      }

      const uint17 = DECODE_17[chr]
      if (uint17 !== undefined) {
        switch (this.#i) {
          case 0: {
            this.#aaaaaaaaaaaaaaaaa = uint17
            uint8s.push((this.#aaaaaaaaaaaaaaaaa >> 9) & 0b11111111)
            uint8s.push((this.#aaaaaaaaaaaaaaaaa >> 1) & 0b11111111)
            break
          }
          case 1: {
            this.#bbbbbbbbbbbbbbbbb = uint17
            uint8s.push(((this.#aaaaaaaaaaaaaaaaa << 7) | (this.#bbbbbbbbbbbbbbbbb >> 10)) & 0b11111111)
            uint8s.push((this.#bbbbbbbbbbbbbbbbb >> 2) & 0b11111111)
            break
          }
          case 2: {
            this.#ccccccccccccccccc = uint17
            uint8s.push(((this.#bbbbbbbbbbbbbbbbb << 6) | (this.#ccccccccccccccccc >> 11)) & 0b11111111)
            uint8s.push((this.#ccccccccccccccccc >> 3) & 0b11111111)
            break
          }
          case 3: {
            this.#ddddddddddddddddd = uint17
            uint8s.push(((this.#ccccccccccccccccc << 5) | (this.#ddddddddddddddddd >> 12)) & 0b11111111)
            uint8s.push((this.#ddddddddddddddddd >> 4) & 0b11111111)
            break
          }
          case 4: {
            this.#eeeeeeeeeeeeeeeee = uint17
            uint8s.push(((this.#ddddddddddddddddd << 4) | (this.#eeeeeeeeeeeeeeeee >> 13)) & 0b11111111)
            uint8s.push((this.#eeeeeeeeeeeeeeeee >> 5) & 0b11111111)
            break
          }
          case 5: {
            this.#fffffffffffffffff = uint17
            uint8s.push(((this.#eeeeeeeeeeeeeeeee << 3) | (this.#fffffffffffffffff >> 14)) & 0b11111111)
            uint8s.push((this.#fffffffffffffffff >> 6) & 0b11111111)
            break
          }
          case 6: {
            this.#ggggggggggggggggg = uint17
            uint8s.push(((this.#fffffffffffffffff << 2) | (this.#ggggggggggggggggg >> 15)) & 0b11111111)
            uint8s.push((this.#ggggggggggggggggg >> 7) & 0b11111111)
            break
          }
          case 7: {
            this.#hhhhhhhhhhhhhhhhh = uint17
            uint8s.push(((this.#ggggggggggggggggg << 1) | (this.#hhhhhhhhhhhhhhhhh >> 16)) & 0b11111111)
            uint8s.push((this.#hhhhhhhhhhhhhhhhh >> 8) & 0b11111111)
            uint8s.push(this.#hhhhhhhhhhhhhhhhh & 0b11111111)
            break
          }
        }
        this.#i = (this.#i + 1) % 8
        continue
      }

      const uint9 = DECODE_9[chr]
      if (uint9 !== undefined) {
        switch (this.#i) {
          case 0: {
            // |yyyyyyyyy (y is padded with 0b1)
            // |AAAAAAAA
            uint8s.push((uint9 >> 1) & 0b11111111)
            if ((uint9 & 0b000000001) === 0b000000001) {
              // OK
            } else {
              throw Error('padding mismatch')
            }
            break
          }
          case 1: {
            // aaaaaaaaaaaaaaaa|ayyyyyyyyy (y is padded with 0b11)
            // AAAAAAAABBBBBBBB|CCCCCCCC
            uint8s.push(((this.#aaaaaaaaaaaaaaaaa << 7) | (uint9 >> 2)) & 0b11111111)
            if ((uint9 & 0b000000011) === 0b000000011) {
              // OK
            } else {
              throw Error('padding mismatch')
            }
            break
          }
          case 2: {
            // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbb|bbyyyyyyyyy (y is padded with 0b111)
            // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDD|EEEEEEEE
            uint8s.push(((this.#bbbbbbbbbbbbbbbbb << 6) | (uint9 >> 3)) & 0b11111111)
            if ((uint9 & 0b000000111) === 0b000000111) {
              // OK
            } else {
              throw Error('padding mismatch')
            }
            break
          }
          case 3: {
            // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbcccccccccccccc|cccyyyyyyyyy (y is padded with 0b1111)
            // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDDEEEEEEEEFFFFFFFF|GGGGGGGG
            uint8s.push(((this.#ccccccccccccccccc << 5) | (uint9 >> 4)) & 0b11111111)
            if ((uint9 & 0b000001111) === 0b000001111) {
              // OK
            } else {
              throw Error('padding mismatch')
            }
            break
          }
          case 4: {
            // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbcccccccccccccccccddddddddddddd|ddddyyyyyyyyy (y is padded with 0b11111)
            // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDDEEEEEEEEFFFFFFFFGGGGGGGGHHHHHHHH|IIIIIIII
            uint8s.push(((this.#ddddddddddddddddd << 4) | (uint9 >> 5)) & 0b11111111)
            if ((uint9 & 0b000011111) === 0b000011111) {
              // OK
            } else {
              throw Error('padding mismatch')
            }
            break
          }
          case 5: {
            // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbcccccccccccccccccdddddddddddddddddeeeeeeeeeeee|eeeeeyyyyyyyyy (y is padded with 0b111111)
            // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDDEEEEEEEEFFFFFFFFGGGGGGGGHHHHHHHHIIIIIIIIJJJJJJJJ|KKKKKKKK
            uint8s.push(((this.#eeeeeeeeeeeeeeeee << 3) | (uint9 >> 6)) & 0b11111111)
            if ((uint9 & 0b000111111) === 0b000111111) {
              // OK
            } else {
              throw Error('padding mismatch')
            }
            break
          }
          case 6: {
            // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbcccccccccccccccccdddddddddddddddddeeeeeeeeeeeeeeeeefffffffffff|ffffffyyyyyyyyy (y is padded with 0b1111111)
            // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDDEEEEEEEEFFFFFFFFGGGGGGGGHHHHHHHHIIIIIIIIJJJJJJJJKKKKKKKKLLLLLLLL|MMMMMMMM
            uint8s.push(((this.#fffffffffffffffff << 2) | (uint9 >> 7)) & 0b11111111)
            if ((uint9 & 0b001111111) === 0b001111111) {
              // OK
            } else {
              throw Error('padding mismatch')
            }
            break
          }
          case 7: {
            // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbcccccccccccccccccdddddddddddddddddeeeeeeeeeeeeeeeeefffffffffffffffffgggggggggg|gggggggyyyyyyyyy
            // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDDEEEEEEEEFFFFFFFFGGGGGGGGHHHHHHHHIIIIIIIIJJJJJJJJKKKKKKKKLLLLLLLLMMMMMMMMNNNNNNNN|OOOOOOOOPPPPPPPP
            uint8s.push(((this.#ggggggggggggggggg << 1) | (uint9 >> 8)) & 0b11111111)
            uint8s.push(uint9 & 0b11111111)
            break
          }
        }
        this.#pad = true
        continue
      }

      const uint1 = DECODE_1[chr]
      if (uint1 !== undefined) {
        switch (this.#i) {
          case 0: {
            throw Error('wrong padding character')
          }
          case 1: {
            throw Error('wrong padding character')
          }
          case 2: {
            throw Error('wrong padding character')
          }
          case 3: {
            throw Error('wrong padding character')
          }
          case 4: {
            throw Error('wrong padding character')
          }
          case 5: {
            throw Error('wrong padding character')
          }
          case 6: {
            throw Error('wrong padding character')
          }
          case 7: {
            // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbcccccccccccccccccdddddddddddddddddeeeeeeeeeeeeeeeeefffffffffffffffffgggggggggg|gggggggz
            // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDDEEEEEEEEFFFFFFFFGGGGGGGGHHHHHHHHIIIIIIIIJJJJJJJJKKKKKKKKLLLLLLLLMMMMMMMMNNNNNNNN|OOOOOOOO
            uint8s.push(((this.#ggggggggggggggggg << 1) | uint1) & 0b11111111)
            break
          }
        }
        this.#pad = true
        continue
      }

      throw Error('unrecognised code point')
    }

    return uint8s
  }

  end (str) {
    const uint8s = str === undefined ? [] : this.write(str)

    // Check padding
    if (!this.#pad) {
      switch (this.#i) {
        case 0: {
          // Do nothing
          break
        }
        case 1: {
          // aaaaaaaaaaaaaaaa|a| (a is padded with 0b1)
          // AAAAAAAABBBBBBBB| |
          if ((this.#aaaaaaaaaaaaaaaaa & 0b00000000000000001) === 0b00000000000000001) {
            // OK
          } else {
            throw Error('padding mismatch')
          }
          break
        }
        case 2: {
          // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbb|bb| (b is padded with 0b11)
          // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDD|  |
          if ((this.#bbbbbbbbbbbbbbbbb & 0b00000000000000011) === 0b00000000000000011) {
            // OK
          } else {
            throw Error('padding mismatch')
          }
          break
        }
        case 3: {
          // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbcccccccccccccc|ccc| (c is padded with 0b111)
          // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDDEEEEEEEEFFFFFFFF|   |
          if ((this.#ccccccccccccccccc & 0b00000000000000111) === 0b00000000000000111) {
            // OK
          } else {
            throw Error('padding mismatch')
          }
          break
        }
        case 4: {
          // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbcccccccccccccccccddddddddddddd|dddd| (d is padded with 0b1111)
          // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDDEEEEEEEEFFFFFFFFGGGGGGGGHHHHHHHH|    |
          if ((this.#ddddddddddddddddd & 0b00000000000001111) === 0b00000000000001111) {
            // OK
          } else {
            throw Error('padding mismatch')
          }
          break
        }
        case 5: {
          // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbcccccccccccccccccdddddddddddddddddeeeeeeeeeeee|eeeee| (e is padded with 0b11111)
          // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDDEEEEEEEEFFFFFFFFGGGGGGGGHHHHHHHHIIIIIIIIJJJJJJJJ|     |
          if ((this.#eeeeeeeeeeeeeeeee & 0b00000000000011111) === 0b00000000000011111) {
            // OK
          } else {
            throw Error('padding mismatch')
          }
          break
        }
        case 6: {
          // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbcccccccccccccccccdddddddddddddddddeeeeeeeeeeeeeeeeefffffffffff|ffffff| (f is padded with 0b111111)
          // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDDEEEEEEEEFFFFFFFFGGGGGGGGHHHHHHHHIIIIIIIIJJJJJJJJKKKKKKKKLLLLLLLL|      |
          if ((this.#fffffffffffffffff & 0b00000000000111111) === 0b00000000000111111) {
            // OK
          } else {
            throw Error('padding mismatch')
          }
          break
        }
        case 7: {
          // aaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbcccccccccccccccccdddddddddddddddddeeeeeeeeeeeeeeeeefffffffffffffffffgggggggggg|ggggggg| (g is padded with 0b1111111)
          // AAAAAAAABBBBBBBBCCCCCCCCDDDDDDDDEEEEEEEEFFFFFFFFGGGGGGGGHHHHHHHHIIIIIIIIJJJJJJJJKKKKKKKKLLLLLLLLMMMMMMMMNNNNNNNN|       |
          if ((this.#ggggggggggggggggg & 0b00000000001111111) === 0b00000000001111111) {
            // OK
          } else {
            throw Error('padding mismatch')
          }
          break
        }
      }
    }

    // Reset for reuse
    this.#i = 0
    this.#pad = false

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
