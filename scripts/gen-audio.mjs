// Generates soft placeholder WAV tracks so the music player works out of the box.
// Replace public/audio/*.wav (or point content.js at your real songs) later.
// Run:  node scripts/gen-audio.mjs

import { mkdirSync, writeFileSync } from 'fs'
import { dirname, resolve } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const OUT_DIR = resolve(__dirname, '../public/audio')

const SR = 22050 // sample rate
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12)
const A = 1 / SR // one sample interval

function createMix(durSec) {
  return new Float32Array(Math.floor(durSec * SR))
}

function addTone(buf, freq, startSec, durSec, amp, { type = 'sine', attack = 0.02, release = 0.2, detune = 0 } = {}) {
  const t0 = Math.floor(startSec * SR)
  const n = Math.floor(durSec * SR)
  const fn =
    type === 'triangle'
      ? (ph) => 4 * Math.abs(ph - 0.5) - 1
      : type === 'saw'
        ? (ph) => 2 * ((ph + 0.5) % 1) - 1
        : Math.sin
  const baseF = midi(freq) * (1 + detune)
  for (let i = 0; i < n && t0 + i < buf.length; i++) {
    const t = i * A
    const env = Math.min(1, t / attack, (durSec - t) / release, 1)
    const f = baseF * (1 + 0.003 * Math.sin(2 * Math.PI * 4.2 * t))
    const phase = (f * t) % 1
    buf[t0 + i] += env * amp * fn(phase)
  }
}

function chordNotes(notes, startSec, durSec, amp, opts) {
  notes.forEach((n) => addTone(buf, n, startSec, durSec, amp, opts))
}

let buf

function track1() {
  buf = createMix(24)
  const seq = [
    [[45, 48, 52, 57], [57, 60, 64, 69]],
    [[41, 45, 48, 53], [53, 57, 60, 65]],
    [[48, 52, 55, 60], [60, 64, 67, 72]],
    [[43, 47, 50, 55], [55, 59, 62, 67]],
  ]
  seq.forEach(([low, high], ci) => {
    const start = ci * 6
    chordNotes(low, start, 6, 0.11, { type: 'sine', attack: 1.4, release: 2.4 })
    chordNotes(high, start + 0.5, 5.4, 0.05, { type: 'sine', attack: 1.2, release: 2.2 })
    // slow glassy arpeggio
    for (let k = 0; k < 6; k++) {
      addTone(buf, high[k % high.length] + 12, start + 1 + k * 0.85, 1.6, 0.05, {
        type: 'triangle',
        attack: 0.05,
        release: 1.2,
      })
    }
  })
}

function track2() {
  buf = createMix(24)
  const seq = [
    [[48, 52, 55, 60], [67, 64, 60]], // C arp
    [[43, 47, 50, 55], [62, 59, 55]], // G
    [[45, 48, 52, 57], [64, 60, 57]], // Am
    [[41, 45, 48, 53], [60, 57, 53]], // F
  ]
  seq.forEach(([low, arp], ci) => {
    const start = ci * 6
    chordNotes(low, start, 6, 0.09, { type: 'sine', attack: 0.8, release: 2.2 })
    for (let k = 0; k < 8; k++) {
      const note = arp[k % arp.length]
      addTone(buf, note + 12, start + k * 0.7, 0.5, 0.07, { type: 'triangle', attack: 0.02, release: 0.4 })
    }
  })
}

function track3() {
  buf = createMix(28)
  const seq = [
    [[50, 54, 57, 62], [62, 66, 69, 74]], // D
    [[47, 51, 54, 59], [59, 62, 66, 71]], // G
    [[45, 49, 52, 57], [57, 61, 64, 69]], // A
    [[47, 51, 54, 58], [58, 62, 65, 70]], // Bm
  ]
  seq.forEach(([low, high], ci) => {
    const start = ci * 7
    chordNotes(low, start, 7, 0.08, { type: 'sine', attack: 0.4, release: 1.8 })
    for (let k = 0; k < 12; k++) {
      addTone(buf, high[k % high.length], start + 0.3 + k * 0.52, 0.35, 0.06, {
        type: 'triangle',
        attack: 0.01,
        release: 0.3,
      })
    }
  })
}

function writeWav(path, samples) {
  const numSamples = samples.length
  const buffer = Buffer.alloc(44 + numSamples * 2)
  buffer.write('RIFF', 0)
  buffer.writeUInt32LE(36 + numSamples * 2, 4)
  buffer.write('WAVE', 8)
  buffer.write('fmt ', 12)
  buffer.writeUInt32LE(16, 16)
  buffer.writeUInt16LE(1, 20) // PCM
  buffer.writeUInt16LE(1, 22) // mono
  buffer.writeUInt32LE(SR, 24)
  buffer.writeUInt32LE(SR * 2, 28)
  buffer.writeUInt16LE(2, 32)
  buffer.writeUInt16LE(16, 34)
  buffer.write('data', 36)
  buffer.writeUInt32LE(numSamples * 2, 40)
  for (let i = 0; i < numSamples; i++) {
    const v = Math.max(-1, Math.min(1, samples[i])) * 0.9
    buffer.writeInt16LE(Math.round(v * 32767), 44 + i * 2)
  }
  writeFileSync(path, buffer)
  console.log('wrote', path, (buffer.length / 1024).toFixed(0) + ' KB')
}

mkdirSync(OUT_DIR, { recursive: true })
track1()
writeWav(resolve(OUT_DIR, 'track-1.wav'), buf)
track2()
writeWav(resolve(OUT_DIR, 'track-2.wav'), buf)
track3()
writeWav(resolve(OUT_DIR, 'track-3.wav'), buf)
console.log('done ✨')