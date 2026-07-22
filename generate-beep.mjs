/**
 * Generates a short notification beep WAV file (880Hz, 0.3s, mono, 44100Hz, 16-bit PCM)
 * This produces a clean "ping" alert sound — not musical.
 * Output: android/app/src/main/res/raw/beep.wav
 */
import fs from 'fs'
import path from 'path'

const SAMPLE_RATE   = 44100
const FREQUENCY     = 880        // Hz — bright alert tone (A5 note ping)
const DURATION_SEC  = 0.3        // seconds — short and crisp
const AMPLITUDE     = 0.6        // 0.0 – 1.0 (60% volume to avoid clipping)
const NUM_CHANNELS  = 1          // mono
const BITS_PER_SAMPLE = 16

const numSamples  = Math.floor(SAMPLE_RATE * DURATION_SEC)
const dataSize    = numSamples * NUM_CHANNELS * (BITS_PER_SAMPLE / 8)
const fileSize    = 44 + dataSize

const buffer = Buffer.alloc(fileSize)

// ── RIFF Header ──────────────────────────────────────────────────────────────
buffer.write('RIFF', 0)
buffer.writeUInt32LE(fileSize - 8, 4)
buffer.write('WAVE', 8)

// ── fmt  chunk ───────────────────────────────────────────────────────────────
buffer.write('fmt ', 12)
buffer.writeUInt32LE(16, 16)               // chunk size
buffer.writeUInt16LE(1, 20)               // PCM = 1
buffer.writeUInt16LE(NUM_CHANNELS, 22)
buffer.writeUInt32LE(SAMPLE_RATE, 24)
buffer.writeUInt32LE(SAMPLE_RATE * NUM_CHANNELS * BITS_PER_SAMPLE / 8, 28) // byte rate
buffer.writeUInt16LE(NUM_CHANNELS * BITS_PER_SAMPLE / 8, 32)               // block align
buffer.writeUInt16LE(BITS_PER_SAMPLE, 34)

// ── data chunk ───────────────────────────────────────────────────────────────
buffer.write('data', 36)
buffer.writeUInt32LE(dataSize, 40)

const maxVal = (2 ** (BITS_PER_SAMPLE - 1)) - 1

for (let i = 0; i < numSamples; i++) {
  const t = i / SAMPLE_RATE

  // Sine wave with exponential fade-out envelope — clean "ding" shape
  const envelope = Math.exp(-t * 12)
  const sample   = Math.sin(2 * Math.PI * FREQUENCY * t) * AMPLITUDE * envelope

  const value = Math.round(sample * maxVal)
  buffer.writeInt16LE(value, 44 + i * 2)
}

// ── Write file ────────────────────────────────────────────────────────────────
const outDir  = path.join('android', 'app', 'src', 'main', 'res', 'raw')
const outFile = path.join(outDir, 'beep.wav')

fs.mkdirSync(outDir, { recursive: true })
fs.writeFileSync(outFile, buffer)

console.log(`✅  beep.wav generated → ${outFile}`)
console.log(`    Samples: ${numSamples} | Size: ${fileSize} bytes | Frequency: ${FREQUENCY}Hz | Duration: ${DURATION_SEC}s`)
