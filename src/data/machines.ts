export type Machine = {
  id: string
  name: string
  maker: string
  year: number
  type: string
  accent: string
  summary: string
  traits: string[]
  scenes: string[]
  transmissions: string[]
  citationIds?: string[]
}

export const machines: Machine[] = [
  { id: 'tb303', name: 'Roland TB-303', maker: 'Roland', year: 1981, type: 'Bass line synthesizer', accent: '#e9ff58', summary: 'A commercially unsuccessful accompaniment machine rediscovered in Chicago. Its slide, accent, resonant filter, and awkward sequencer became the grammar of acid.', traits: ['Saw / square oscillator', 'Resonant low-pass filter', 'Slide and accent sequencer', 'CV / gate sync'], scenes: ['Chicago acid', 'UK rave', 'Acid techno', 'Acid trance', 'Goa'], transmissions: ['Phuture — Acid Tracks', 'Hardfloor — Acperience 1', 'Josh Wink — Higher State of Consciousness'] },
  { id: 'tr808', name: 'Roland TR-808', maker: 'Roland', year: 1980, type: 'Analog rhythm composer', accent: '#ff8c68', summary: 'Its synthetic kick, snare, cowbell, and handclap initially sounded unlike real drums. That abstraction made it foundational to electro, house, techno, hip-hop, and bass music.', traits: ['Analog drum synthesis', '16-step sequencer', 'Instrument accents', 'Distinctive sub-bass kick'], scenes: ['Electro', 'Detroit techno', 'Chicago house', 'Miami bass'], transmissions: ['Cybotron — Clear', 'Afrika Bambaataa — Planet Rock', 'Marvin Gaye — Sexual Healing'] },
  { id: 'tr909', name: 'Roland TR-909', maker: 'Roland', year: 1983, type: 'Hybrid rhythm composer', accent: '#56f5ce', summary: 'Analog kick, snare, and toms met digital cymbal samples and MIDI. Its forceful timing and physical kick became core infrastructure for house and techno.', traits: ['Analog / sample hybrid', 'MIDI synchronization', 'Shuffle control', 'Per-instrument tuning'], scenes: ['Chicago house', 'Detroit techno', 'Berlin techno', 'Trance'], transmissions: ['Mr. Fingers — Can You Feel It', 'Jeff Mills — The Bells', 'Inner City — Good Life'] },
  { id: 'akai-mpc60', name: 'Akai MPC60', maker: 'Akai / Roger Linn', year: 1988, type: 'Sampling production center', accent: '#ffa64f', summary: 'Pads, sampling, sequencing, and distinctive timing placed an entire studio under the performer’s hands.', traits: ['12-bit sampling', 'Velocity-sensitive pads', 'Swing timing', 'MIDI sequencing'], scenes: ['Hip-hop', 'House', 'Broken beat', 'Sample-based techno'], transmissions: ['Moodymann — Silentintroduction', 'Theo Parrish — First Floor'] },
  { id: 'emu-sp1200', name: 'E-mu SP-1200', maker: 'E-mu Systems', year: 1987, type: 'Sampling drum machine', accent: '#c48aff', summary: 'Limited sample time and crunchy 12-bit conversion made compression and constraint into a recognizable production aesthetic.', traits: ['12-bit sampling', '10-second sample memory', 'Swing sequencer', 'Eight assignable outputs'], scenes: ['Hip-hop', 'New York house', 'Detroit sample techno'], transmissions: ['Todd Terry — A Day in the Life', 'Daft Punk — Revolution 909'] },
  { id: 'atari-st', name: 'Atari ST', maker: 'Atari', year: 1985, type: 'MIDI computer', accent: '#5aa8ff', summary: 'Built-in MIDI ports and affordable sequencing software made the ST a central nervous system for European and American electronic studios.', traits: ['Built-in MIDI ports', 'Cubase / Creator support', 'Graphic sequencing', 'Affordable home studio'], scenes: ['Detroit techno', 'UK rave', 'Trance', 'Jungle'], transmissions: ['Studio infrastructure rather than a single audible signature'] },
  { id: 'fairlight-cmi', name: 'Fairlight CMI', maker: 'Fairlight', year: 1979, type: 'Digital sampling workstation', accent: '#ff78c8', summary: 'An expensive early workstation that made sampled sound visible, editable, and playable, influencing pop production before sampling democratized.', traits: ['Digital sampling', 'Page R sequencer', 'Light pen interface', 'Additive synthesis'], scenes: ['Art pop', 'Synth-pop', 'Electronic composition'], transmissions: ['Art of Noise — Close (to the Edit)', 'Kate Bush — Running Up That Hill'] },
  { id: 'ems-vcs3', name: 'EMS VCS 3', maker: 'Electronic Music Studios', year: 1969, type: 'Portable modular synthesizer', accent: '#80ffd4', summary: 'A compact pin-matrix modular used by experimental composers, radiophonic studios, and rock musicians before dance music’s machine ecosystem formed.', traits: ['Pin-matrix routing', 'Three oscillators', 'Ring modulation', 'Portable modular design'], scenes: ['Musique concrète', 'Radiophonic music', 'Kosmische'], transmissions: ['White Noise — An Electric Storm', 'Pink Floyd — On the Run'] },
]
