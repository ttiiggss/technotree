import { useEffect, useMemo, useRef, useState } from 'react'
import type { Machine } from '../../data/machines'

type ControlValue = number
type Control = { id: string; label: string; min: number; max: number; step: number; unit: string; default: number }

type Profile = {
  id: string
  description: string
  controls: Control[]
  step: (context: AudioContext, output: GainNode, noise: AudioBuffer, tickStep: number, values: Record<string, ControlValue>, playHead: number) => void
}

const midi = (value: number) => 55 * Math.pow(2, (value - 57) / 12)
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

const noiseBuffer = (context: AudioContext): AudioBuffer => {
  const buffer = context.createBuffer(1, Math.max(context.sampleRate * 0.4, 1024), context.sampleRate)
  const channel = buffer.getChannelData(0)
  for (let index = 0; index < channel.length; index++) channel[index] = Math.random() * 2 - 1
  return buffer
}

const triggerTone = (
  context: AudioContext,
  output: AudioNode,
  { frequency, type, duration, time, volume, waveType }: {
    frequency: number
    type: OscillatorType
    duration: number
    time: number
    volume: number
    waveType?: OscillatorType
  },
) => {
  const oscillator = context.createOscillator()
  const gain = context.createGain()
  oscillator.type = waveType ?? type
  oscillator.frequency.value = frequency
  gain.gain.setValueAtTime(0.0001, time)
  gain.gain.exponentialRampToValueAtTime(clamp(volume, 0.001, 1), time + 0.008)
  gain.gain.exponentialRampToValueAtTime(0.0001, time + duration)
  oscillator.connect(gain)
  gain.connect(output)
  oscillator.start(time)
  oscillator.stop(time + duration)
}

const triggerNoise = (
  context: AudioContext,
  output: AudioNode,
  noise: AudioBuffer,
  {
    filterType = 'highpass',
    filterFreq = 8000,
    duration,
    time,
    volume,
  }: {
    filterType?: BiquadFilterType
    filterFreq: number
    duration: number
    time: number
    volume: number
  },
) => {
  const source = context.createBufferSource()
  const filter = context.createBiquadFilter()
  const gain = context.createGain()

  source.buffer = noise
  source.loop = false
  filter.type = filterType
  filter.frequency.value = filterFreq
  gain.gain.setValueAtTime(0.0001, time)
  gain.gain.exponentialRampToValueAtTime(clamp(volume, 0.001, 1), time + 0.002)
  gain.gain.exponentialRampToValueAtTime(0.0001, time + duration)

  source.connect(filter)
  filter.connect(gain)
  gain.connect(output)
  source.start(time)
  source.stop(time + duration)
}

const triggerKick = (context: AudioContext, output: AudioNode, { frequency, decay, time, volume }: { frequency: number; decay: number; time: number; volume: number }) => {
  const oscillator = context.createOscillator()
  const gain = context.createGain()
  oscillator.type = 'sine'
  oscillator.frequency.setValueAtTime(frequency * 2.4, time)
  oscillator.frequency.exponentialRampToValueAtTime(frequency, time + Math.min(decay * 0.45, 0.08))
  gain.gain.setValueAtTime(0.0001, time)
  gain.gain.exponentialRampToValueAtTime(clamp(volume, 0.001, 1), time + 0.003)
  gain.gain.exponentialRampToValueAtTime(0.0001, time + decay)
  oscillator.connect(gain).connect(output)
  oscillator.start(time)
  oscillator.stop(time + decay)
}

const triggerMetal = (context: AudioContext, output: AudioNode, { base, decay, time, volume }: { base: number; decay: number; time: number; volume: number }) => {
  const mix = context.createGain()
  const filter = context.createBiquadFilter()
  const gain = context.createGain()
  const ratios = [1, 1.342, 1.654, 1.902, 2.417, 2.917]

  mix.gain.value = 0.12
  filter.type = 'highpass'
  filter.frequency.value = 6500
  gain.gain.setValueAtTime(0.0001, time)
  gain.gain.exponentialRampToValueAtTime(clamp(volume, 0.001, 1), time + 0.002)
  gain.gain.exponentialRampToValueAtTime(0.0001, time + decay)
  mix.connect(filter).connect(gain).connect(output)

  for (const ratio of ratios) {
    const oscillator = context.createOscillator()
    oscillator.type = 'square'
    oscillator.frequency.value = base * ratio
    oscillator.connect(mix)
    oscillator.start(time)
    oscillator.stop(time + decay)
  }
}

const profile303: Profile = {
  id: 'tb303',
  description: 'A bassline model with 16-step accents and a modulated resonant filter, based on the classic acid workflow.',
  controls: [
    { id: 'tempo', label: 'TEMPO', min: 90, max: 170, step: 1, unit: 'BPM', default: 128 },
    { id: 'cutoff', label: 'CUTOFF', min: 120, max: 3500, step: 10, unit: 'Hz', default: 900 },
    { id: 'resonance', label: 'RESONANCE', min: 0.5, max: 28, step: 0.5, unit: 'Q', default: 10 },
    { id: 'accent', label: 'ACCENT', min: 0.2, max: 1, step: 0.05, unit: '', default: 0.55 },
  ],
  step(context, output, noise, tickStep, values, time) {
    const sequence = [54, 57, 50, null, 62, 47, 50, null, 55, 58, 50, null, 60, 47, 55, null]
    const midiNote = sequence[tickStep % sequence.length]
    if (midiNote == null) return

    const accent = tickStep % 4 === 0 ? clamp(values.accent ?? 1, 0.1, 1) : clamp((values.accent ?? 0.55) * 0.7, 0.1, 1)
    const freq = midi(midiNote)
    const filter = context.createBiquadFilter()
    const gain = context.createGain()

    filter.type = 'lowpass'
    filter.frequency.value = clamp(values.cutoff ?? 900, 100, 3500)
    filter.Q.value = clamp(values.resonance ?? 10, 0.5, 28)

    gain.gain.setValueAtTime(0.0001, time)
    gain.gain.exponentialRampToValueAtTime(0.22 * accent, time + 0.002)
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.16)

    const oscillator = context.createOscillator()
    const slide = context.createOscillator()
    oscillator.type = 'sawtooth'
    oscillator.frequency.setValueAtTime(freq, time)
    oscillator.frequency.exponentialRampToValueAtTime(freq * 0.78, time + 0.05)
    slide.type = 'triangle'
    slide.frequency.value = freq

    const mix = context.createGain()
    mix.gain.setValueAtTime(0.5, time)

    oscillator.connect(mix)
    slide.connect(mix)
    mix.connect(filter)
    filter.connect(gain)
    gain.connect(output)
    oscillator.start(time)
    slide.start(time)
    oscillator.stop(time + 0.16)
    slide.stop(time + 0.16)

    if (tickStep % 2 === 0) {
      triggerNoise(context, output, noise, { filterFreq: 14000, duration: 0.08, time, volume: 0.04 * accent })
    }
    if (tickStep % 7 === 0) {
      triggerTone(context, output, {
        frequency: 80,
        type: 'square',
        duration: 0.04,
        time,
        volume: 0.01 * accent,
        waveType: 'square',
      })
    }
  },
}

const profile808: Profile = {
  id: 'tr808',
  description: 'An original analog-style study with synthesized kick, snare, metallic hats, clap, and cowbell. It uses no Roland samples or circuit emulation.',
  controls: [
    { id: 'tempo', label: 'TEMPO', min: 80, max: 190, step: 1, unit: 'BPM', default: 124 },
    { id: 'kick', label: 'KICK TUNE', min: 40, max: 110, step: 1, unit: 'Hz', default: 52 },
    { id: 'kickDecay', label: 'KICK DECAY', min: 0.12, max: 0.7, step: 0.01, unit: 'S', default: 0.38 },
    { id: 'snare', label: 'SNARE SNAP', min: 700, max: 3600, step: 25, unit: 'Hz', default: 1800 },
    { id: 'hat', label: 'HAT DECAY', min: 0.03, max: 0.24, step: 0.005, unit: 'S', default: 0.09 },
    { id: 'accent', label: 'ACCENT', min: 0.25, max: 1, step: 0.05, unit: '', default: 0.72 },
  ],
  step(context, output, noise, tickStep, values, time) {
    const step = tickStep % 16
    const accent = step % 4 === 0 ? values.accent ?? 0.72 : (values.accent ?? 0.72) * 0.72
    const kick = [0, 4, 7, 8, 12]
    const snare = [4, 12]
    const clap = [4, 12]
    const cowbell = [3, 11]
    const openHat = [2, 6, 10, 14]
    const closedHat = [1, 3, 5, 7, 9, 11, 13, 15]

    if (kick.includes(step)) {
      triggerKick(context, output, { frequency: values.kick ?? 52, decay: values.kickDecay ?? 0.38, time, volume: 0.78 * accent })
    }

    if (snare.includes(step)) {
      triggerNoise(context, output, noise, {
        filterType: 'bandpass',
        filterFreq: clamp(values.snare ?? 1800, 700, 3600),
        duration: 0.12,
        time,
        volume: 0.22 * accent,
      })
      triggerTone(context, output, { frequency: 190, type: 'triangle', duration: 0.09, time, volume: 0.07 * accent })
    }

    if (closedHat.includes(step)) {
      triggerMetal(context, output, { base: 330, decay: clamp(values.hat ?? 0.09, 0.03, 0.24), time, volume: 0.18 * accent })
    }
    if (openHat.includes(step)) {
      triggerMetal(context, output, { base: 330, decay: 0.36, time, volume: 0.22 * accent })
    }
    if (clap.includes(step)) {
      for (const offset of [0, 0.018, 0.036]) triggerNoise(context, output, noise, { filterType: 'bandpass', filterFreq: 1800, duration: 0.07, time: time + offset, volume: 0.12 * accent })
    }
    if (cowbell.includes(step)) {
      triggerTone(context, output, { frequency: 540, type: 'square', duration: 0.1, time, volume: 0.06 * accent })
      triggerTone(context, output, { frequency: 800, type: 'square', duration: 0.1, time, volume: 0.045 * accent })
    }
  },
}

const profile909: Profile = {
  id: 'tr909',
  description: 'An original hybrid-style study with punchy analog-like drums and a synthetic digital-like cymbal layer. It uses no Roland sample assets.',
  controls: [
    { id: 'tempo', label: 'TEMPO', min: 90, max: 190, step: 1, unit: 'BPM', default: 128 },
    { id: 'swing', label: 'SHUFFLE', min: 0, max: 55, step: 1, unit: 'MS', default: 12 },
    { id: 'kick', label: 'KICK TUNE', min: 42, max: 105, step: 1, unit: 'Hz', default: 57 },
    { id: 'kickDecay', label: 'KICK DECAY', min: 0.08, max: 0.35, step: 0.01, unit: 'S', default: 0.19 },
    { id: 'snare', label: 'SNARE TONE', min: 700, max: 3200, step: 25, unit: 'Hz', default: 1750 },
    { id: 'cymbal', label: 'CYMBAL DECAY', min: 0.05, max: 0.55, step: 0.01, unit: 'S', default: 0.18 },
  ],
  step(context, output, noise, tickStep, values, time) {
    const step = tickStep % 16
    const swing = (step % 2 ? clamp(values.swing ?? 0, 0, 55) / 1000 : 0)
    const playTime = time + swing
    const accent = step % 4 === 0 ? 0.92 : 0.66
    const kickPattern = [0, 4, 8, 12]
    const snarePattern = [4, 12]
    const hiHatPattern = [2, 6, 10, 14]
    const ridePattern = [0, 8]

    if (kickPattern.includes(step)) {
      triggerKick(context, output, { frequency: values.kick ?? 57, decay: values.kickDecay ?? 0.19, time: playTime, volume: 0.88 * accent })
      triggerNoise(context, output, noise, { filterType: 'highpass', filterFreq: 4500, duration: 0.018, time: playTime, volume: 0.025 * accent })
    }

    if (snarePattern.includes(step)) {
      triggerNoise(context, output, noise, {
        filterType: 'bandpass',
        filterFreq: clamp(values.snare ?? 1750, 700, 3200),
        duration: 0.09,
        time: playTime,
        volume: 0.25 * accent,
      })
      triggerTone(context, output, { frequency: 210, type: 'triangle', duration: 0.07, time: playTime, volume: 0.055 * accent })
    }

    if (hiHatPattern.includes(step)) {
      triggerMetal(context, output, { base: 410, decay: values.cymbal ?? 0.18, time: playTime, volume: 0.16 * accent })
    }
    if (ridePattern.includes(step)) {
      triggerMetal(context, output, { base: 520, decay: (values.cymbal ?? 0.18) * 2.2, time: playTime, volume: 0.11 * accent })
    }
  },
}

const profileSampling = (id: string, label: string): Profile => ({
  id,
  description: `A ${label}-class sampling path with velocity-shaped drum and melody events for ${label} era style sequencing.`,
  controls: [
    { id: 'tempo', label: 'TEMPO', min: 85, max: 170, step: 1, unit: 'BPM', default: 110 },
    { id: 'swing', label: 'SWING', min: 0, max: 55, step: 1, unit: 'MS', default: 18 },
    { id: 'crunch', label: 'CRUNCH', min: 0.2, max: 1, step: 0.05, unit: '', default: 0.5 },
    { id: 'accent', label: 'ACCENT', min: 0.2, max: 1, step: 0.05, unit: '', default: 0.6 },
  ],
  step(context, output, noise, tickStep, values, time) {
    const step = tickStep % 16
    const swing = (step % 2 ? clamp(values.swing || 18, 0, 55) / 1000 : 0)
    const scheduleTime = time + swing
    const kick = [0, 4, 8, 13]
    const snare = [2, 6, 10, 14]
    const bassline = [48, 53, 55, 53]
    const chord = [60, 63, 67]

    if (kick.includes(step)) {
      triggerTone(context, output, {
        frequency: 58,
        type: 'sine',
        duration: 0.08,
        time: scheduleTime,
        volume: 0.5 * (values.accent || 0.6),
        waveType: 'sine',
      })
    }
    if (snare.includes(step)) {
      triggerNoise(context, output, noise, {
        filterType: 'bandpass',
        filterFreq: 1600,
        duration: 0.12,
        time: scheduleTime,
        volume: 0.3,
      })
    }

    if (step % 4 === 0) {
      triggerTone(context, output, {
        frequency: midi(chord[step / 4]),
        type: 'sawtooth',
        duration: 0.28,
        time: scheduleTime,
        volume: 0.04,
        waveType: 'triangle',
      })
    }
    if (step % 2 === 0) {
      const noteIndex = bassline[(step / 2) % bassline.length]
      triggerTone(context, output, {
        frequency: midi(noteIndex),
        type: 'square',
        duration: 0.09,
        time: scheduleTime,
        volume: 0.08 + (values.crunch || 0.5) * 0.05,
        waveType: 'square',
      })
    }
  },
})

const profileAtari: Profile = {
  id: 'atari-st',
  description: 'A MIDI workstation emulation with a simple sequenced arpeggio and two detuned oscillators.',
  controls: [
    { id: 'tempo', label: 'TEMPO', min: 70, max: 180, step: 1, unit: 'BPM', default: 124 },
    { id: 'spread', label: 'UNISON SPREAD', min: 0, max: 24, step: 1, unit: 'CT', default: 6 },
    { id: 'detune', label: 'DETONE', min: -36, max: 36, step: 1, unit: 'CT', default: 6 },
    { id: 'cutoff', label: 'FILTER', min: 200, max: 3600, step: 25, unit: 'Hz', default: 1300 },
  ],
  step(context, output, noise, tickStep, values, time) {
    const scale = [57, 59, 62, 64, 66, 69, 71, 74]
    const index = tickStep % 16
    const note = midi(scale[index % scale.length])
    const spread = (values.spread || 6) / 12
    const detune = values.detune || 6
    triggerTone(context, output, {
      frequency: note,
      type: 'sawtooth',
      duration: 0.32,
      time,
      volume: 0.08,
      waveType: 'sawtooth',
    })

    const filter = context.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = clamp(values.cutoff || 1300, 100, 3600)

    const oscA = context.createOscillator()
    const oscB = context.createOscillator()
    const gain = context.createGain()
    gain.gain.value = 0.12
    oscA.type = 'square'
    oscB.type = 'square'
    oscA.detune.value = spread
    oscB.detune.value = -spread
    oscA.frequency.value = note * Math.pow(2, detune / 1200)
    oscB.frequency.value = note
    oscA.connect(filter)
    oscB.connect(filter)
    filter.connect(gain)
    gain.connect(output)

    oscA.start(time)
    oscB.start(time)
    oscA.stop(time + 0.28)
    oscB.stop(time + 0.28)

    if (index % 8 === 0) {
      triggerNoise(context, output, noise, {
        filterType: 'highpass',
        filterFreq: 9000,
        duration: 0.05,
        time: time + 0.05,
        volume: 0.02,
      })
    }
  },
}

const profileFairlight: Profile = {
  id: 'fairlight-cmi',
  description: 'A sampler-oriented workstation with phasey pads and short transient stabs, approximating non-real-time sampling workflows.',
  controls: [
    { id: 'tempo', label: 'TEMPO', min: 80, max: 170, step: 1, unit: 'BPM', default: 118 },
    { id: 'bright', label: 'BRIGHTNESS', min: 200, max: 9000, step: 50, unit: 'Hz', default: 4200 },
    { id: 'grain', label: 'GRAIN', min: 0.15, max: 0.8, step: 0.01, unit: '', default: 0.33 },
    { id: 'pan', label: 'PAN WIDTH', min: 0, max: 1, step: 0.05, unit: '', default: 0.35 },
  ],
  step(context, output, noise, tickStep, values, time) {
    const step = tickStep % 16
    const chord = [60, 63, 67]
    const alt = [55, 59, 62, 66]
    const pan = values.pan || 0.35

    if (step % 4 === 0) {
      const root = (noteStep: number) => chord[noteStep]
      triggerTone(context, output, {
        frequency: midi(root(step / 4)),
        type: 'triangle',
        duration: 0.42,
        time,
        volume: values.grain ?? 0.33,
        waveType: 'triangle',
      })
    }
    if (step % 3 === 0) {
      const filter = context.createBiquadFilter()
      filter.type = 'highpass'
      filter.frequency.value = clamp(values.bright || 4200, 200, 9000)
      triggerTone(context, filter, {
        frequency: midi(alt[Math.floor(step / 4) % alt.length]),
        type: 'sawtooth',
        duration: 0.18,
        time,
        volume: 0.05,
        waveType: 'sawtooth',
      })
      filter.connect(output)
    }

    if (step === 8 || step === 12) {
      const channel = context.createStereoPanner()
      const source = context.createBufferSource()
      source.buffer = noise
      const filter = context.createBiquadFilter()
      filter.type = 'bandpass'
      filter.frequency.value = 1700
      const gain = context.createGain()
      gain.gain.setValueAtTime(0.0001, time)
      gain.gain.exponentialRampToValueAtTime(0.06, time + 0.005)
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.16)
      channel.pan.value = step === 8 ? pan : -pan
      source.connect(filter).connect(gain).connect(channel).connect(output)
      source.start(time)
      source.stop(time + 0.18)
    }
  },
}

const profileVcs: Profile = {
  id: 'ems-vcs3',
  description: 'A compact modular patch with evolving drones and short transient bursts for ambient experimental sequences.',
  controls: [
    { id: 'tempo', label: 'TEMPO', min: 60, max: 140, step: 1, unit: 'BPM', default: 96 },
    { id: 'mod', label: 'MODULATION', min: 0, max: 2, step: 0.05, unit: '', default: 0.75 },
    { id: 'feedback', label: 'FEEDBACK', min: 0, max: 1.1, step: 0.05, unit: '', default: 0.45 },
    { id: 'drone', label: 'DRONE', min: 45, max: 90, step: 1, unit: 'Hz', default: 63 },
  ],
  step(context, output, noise, tickStep, values, time) {
    const step = tickStep % 16
    const base = values.drone || 63
    const mod = values.mod || 0.75
    triggerTone(context, output, {
      frequency: base,
      type: 'triangle',
      duration: 0.6,
      time,
      volume: 0.04 + mod * 0.02,
      waveType: 'triangle',
    })

    const feedback = context.createDelay(1)
    const feedGain = context.createGain()
    const noiseGate = context.createGain()
    feedGain.gain.value = clamp(values.feedback || 0.45, 0, 1.1)

    noiseGate.gain.value = mod * 0.05
    noiseGate.connect(feedback)
    feedback.connect(feedGain)
    feedGain.connect(feedback)
    feedback.delayTime.value = 0.2
    noiseGate.connect(output)
    feedback.connect(output)

    if (step % 5 === 0) {
      triggerNoise(context, noiseGate, noise, {
        filterType: 'bandpass',
        filterFreq: 1200,
        duration: 0.35,
        time,
        volume: 0.12,
      })
    }
  },
}

const fallbackProfile: Profile = {
  id: 'fallback',
  description: 'A compact two-voice synthetic model using tonal and noise elements for quick exploration.',
  controls: [
    { id: 'tempo', label: 'TEMPO', min: 70, max: 190, step: 1, unit: 'BPM', default: 112 },
    { id: 'tone', label: 'TONE', min: 120, max: 1200, step: 5, unit: 'Hz', default: 220 },
    { id: 'decay', label: 'DECAY', min: 0.04, max: 0.4, step: 0.01, unit: 'S', default: 0.13 },
    { id: 'grain', label: 'GRAIN', min: 0.05, max: 0.8, step: 0.05, unit: '', default: 0.28 },
  ],
  step(context, output, noise, tickStep, values, time) {
    if (tickStep % 2 === 0) {
      triggerTone(context, output, {
        frequency: values.tone ?? 220,
        type: 'sawtooth',
        duration: 0.2,
        time,
        volume: values.grain ?? 0.28,
        waveType: 'sawtooth',
      })
    }
    if (tickStep % 4 === 1) {
      triggerNoise(context, output, noise, {
        filterType: 'bandpass',
        filterFreq: 2600,
        duration: values.decay || 0.13,
        time,
        volume: 0.07,
      })
    }
  },
}

const profiles: Record<string, Profile> = {
  tb303: profile303,
  tr808: profile808,
  tr909: profile909,
  'akai-mpc60': profileSampling('akai-mpc60', 'MPC60'),
  'emu-sp1200': profileSampling('emu-sp1200', 'Emu SP1200'),
  'atari-st': profileAtari,
  'fairlight-cmi': profileFairlight,
  'ems-vcs3': profileVcs,
}

export function MachinePlayground({ machine }: { machine: Machine }) {
  const profile = profiles[machine.id] ?? fallbackProfile
  const defaults = useMemo<Record<string, number>>(
    () =>
      profile.controls.reduce<Record<string, number>>((store, control) => {
        store[control.id] = control.default
        return store
      }, {}),
    [profile.controls],
  )

  const [values, setValues] = useState(defaults)
  const [playing, setPlaying] = useState(false)
  const valuesRef = useRef<Record<string, number>>(values)
  const runtime = useRef<{
    context: AudioContext
    noise: AudioBuffer
    master: GainNode
    scheduler: number
    nextTime: number
    step: number
  } | null>(null)

  useEffect(() => {
    valuesRef.current = values
  }, [values])

  useEffect(() => {
    stop()
    setValues(defaults)
  }, [defaults])

  useEffect(() => {
    return () => stop()
  }, [])

  const start = () => {
    stop()
    const context = new AudioContext()
    const master = context.createGain()
    const limiter = context.createDynamicsCompressor()
    limiter.threshold.value = -12
    limiter.knee.value = 0
    limiter.ratio.value = 12
    limiter.attack.value = 0.003
    limiter.release.value = 0.08
    master.connect(limiter).connect(context.destination)
    master.gain.value = 0.4
    const noise = noiseBuffer(context)
    let step = 0
    const state = {
      context,
      noise,
      master,
      scheduler: 0,
      nextTime: context.currentTime,
      step: 0,
    }
    runtime.current = state

    const schedule = () => {
      if (runtime.current !== state) return
      const profileNow = profiles[machine.id] ?? fallbackProfile
      while (state.nextTime < context.currentTime + 0.1) {
        profileNow.step(context, master, noise, step, valuesRef.current, state.nextTime)
        step += 1
        state.step = step
        state.nextTime += 60 / Math.max(valuesRef.current.tempo ?? 120, 20) / 4
      }
    }

    void context.resume()
    schedule()
    state.scheduler = window.setInterval(schedule, 25)

    setPlaying(true)
  }

  const stop = () => {
    const current = runtime.current
    if (!current) return
    window.clearInterval(current.scheduler)
    current.master.gain.cancelScheduledValues(current.context.currentTime)
    current.master.gain.setValueAtTime(current.master.gain.value, current.context.currentTime)
    current.master.gain.linearRampToValueAtTime(0.0001, current.context.currentTime + 0.04)
    runtime.current = null
    window.setTimeout(() => void current.context.close(), 50)
    setPlaying(false)
  }

  const apply = (id: string, value: number) => {
    setValues((current) => ({ ...current, [id]: value }))
  }

  const handleToggle = () => {
    if (playing) return stop()
    start()
  }

  return <>
    <div className="acid-console" role="region" aria-label={`${machine.name} test bench`} aria-describedby="machine-lab-description">
      <button aria-pressed={playing} onClick={handleToggle} data-testid="machine-play-toggle">{playing ? '■ STOP SEQUENCE' : '▶ START SEQUENCE'}</button>
      {profile.controls.map((control) => (
        <label key={control.id}>
          {control.label}
          <input
            type="range"
            min={control.min}
            max={control.max}
            step={control.step}
            value={values[control.id] ?? control.default}
            aria-valuetext={`${Math.round((values[control.id] ?? control.default) * 1000) / 1000}${control.unit ? ` ${control.unit}` : ''}`}
            onChange={(event) => apply(control.id, Number(event.target.value))}
          />
          <b>{Math.round((values[control.id] ?? control.default) * 1000) / 1000} {control.unit}</b>
        </label>
      ))}
    </div>
    <p className="sr-only" role="status">{playing ? 'Sequence playing.' : 'Sequence stopped.'}</p><section className="machine-lab-note" id="machine-lab-description">
      <span>NOTE</span>
      <p>{profile.description}</p>
    </section>
  </>
}
