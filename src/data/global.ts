import { nodes as detroitNodes } from './detroit'
import type { ArchiveNode, Relationship, Source } from '../types/archive'

export type GlobalScene = 'detroit' | 'chicago' | 'trance' | 'europe-uk' | 'infrastructure' | 'global-cities'
export type GlobalNode = ArchiveNode & { scene: GlobalScene; listen?: string; listenFor?: string }

const node = (id: string, name: string, year: number, city: string, scene: GlobalScene, kind: ArchiveNode['kind'], role: string, summary: string, listen?: string, listenFor?: string): GlobalNode => ({ id, name, year, city, scene, kind, branch: 'continuum', role, summary, listen, listenFor })

export const globalSources: Source[] = [
  { id: 'techno-rebels', title: 'Techno Rebels', publisher: 'Dan Sicko', url: 'https://www.wsupress.wayne.edu/books/detail/techno-rebels' },
  { id: 'energy-flash-global', title: 'Energy Flash', publisher: 'Simon Reynolds', url: 'https://www.simonreynolds.net/books/energy-flash/' },
  { id: 'last-night-dj', title: 'Last Night a DJ Saved My Life', publisher: 'Bill Brewster & Frank Broughton', url: 'https://www.groveatlantic.com/book/last-night-a-dj-saved-my-life/' },
  { id: 'altered-state', title: 'Altered State', publisher: 'Matthew Collin', url: 'https://www.serpents-tail.com/altered-state.html' },
  { id: 'warp-history', title: 'Warp Records History', publisher: 'Warp Records', url: 'https://warp.net/' },
  { id: 'butter-sessions-global', title: 'Butter Sessions', publisher: 'Butter Sessions', url: 'https://buttersessions.bandcamp.com/' },
  { id: 'tresor-berlin-global', title: 'About', publisher: 'Tresor Berlin', url: 'https://tresorberlin.com/info/about/' },
]

const selectedDetroit = new Set(['mojo', 'cybotron', 'atkins', 'may', 'saunderson', 'ur', 'mills', 'hood', 'drexciya', 'carl-craig', 'stingray'])
const detroit: GlobalNode[] = detroitNodes.filter((entry) => selectedDetroit.has(entry.id)).map((entry) => ({ ...entry, scene: 'detroit', listenFor: entry.id === 'atkins' ? 'The syncopated machine funk and negative space in No UFO’s.' : undefined }))

export const globalNodes: GlobalNode[] = [
  ...detroit,
  node('chicago-city', 'Chicago', 1977, 'Chicago', 'chicago', 'city', 'House metropolis', 'A city whose clubs, radio, communities, and independent labels formed house and acid.'),
  node('warehouse', 'The Warehouse', 1977, 'Chicago', 'chicago', 'venue', 'Foundational club', 'Frankie Knuckles’ room was a social foundation before house became a genre.'),
  node('knuckles', 'Frankie Knuckles', 1977, 'Chicago', 'chicago', 'artist', 'House architect', 'Extended disco, drum machines, and emotional storytelling into a new club practice.', 'https://www.discogs.com/artist/1130-Frankie-Knuckles', 'Listen for the tension between gospel warmth and machine repetition.'),
  node('music-box', 'Music Box', 1982, 'Chicago', 'chicago', 'venue', 'Experimental room', 'Ron Hardy’s intense programming made the club a laboratory for raw tracks and acid.'),
  node('ron-hardy', 'Ron Hardy', 1982, 'Chicago', 'chicago', 'artist', 'Radical selector', 'Hardy used edits, pitch, repetition, and volume to remake records in real time.'),
  node('larry-heard', 'Larry Heard', 1986, 'Chicago', 'chicago', 'artist', 'Deep house originator', 'As Mr. Fingers, Heard established house as introspective and harmonically rich machine soul.', 'https://www.discogs.com/artist/169-Larry-Heard', 'Listen to how Can You Feel It leaves space around its bassline and chords.'),
  node('marshall-jefferson', 'Marshall Jefferson', 1986, 'Chicago', 'chicago', 'artist', 'House music anthem', 'Jefferson brought piano, vocals, and spiritual uplift into foundational Chicago records.'),
  node('phuture', 'Phuture', 1987, 'Chicago', 'chicago', 'collective', 'Acid house genesis', 'DJ Pierre, Spanky, and Herb J made the TB-303 speak in an unprecedented elastic language.', 'https://www.discogs.com/artist/1552-Phuture', 'Follow the slow filter movement across Acid Tracks rather than searching for a conventional melody.'),
  node('trax', 'Trax Records', 1985, 'Chicago', 'chicago', 'label', 'House imprint', 'A foundational but contested label that distributed many defining Chicago records.'),
  node('dance-mania', 'Dance Mania', 1985, 'Chicago', 'chicago', 'label', 'Tracks continuum', 'The label connected house tracks to ghetto house, juke, and footwork.'),
  node('dj-deeon', 'DJ Deeon', 1994, 'Chicago', 'chicago', 'artist', 'Ghetto house innovator', 'Deeon stripped tracks to commanding voice, rapid rhythm, and dancefloor impact.'),
  node('rp-boo', 'RP Boo', 1997, 'Chicago', 'chicago', 'artist', 'Footwork originator', 'His productions opened radical rhythmic space inside juke and footwork.'),
  node('frankfurt', 'Frankfurt', 1988, 'Frankfurt', 'trance', 'city', 'Trance nexus', 'Clubs and labels including Dorian Gray, Eye Q, and Harthouse shaped early trance.'),
  node('dance-2-trance', 'Dance 2 Trance', 1990, 'Frankfurt', 'trance', 'collective', 'Named formation', 'The project helped articulate trance as a distinct European dance-music identity.'),
  node('age-of-love', 'Age of Love', 1990, 'Brussels', 'trance', 'collective', 'Proto-trance landmark', 'The record and its Jam & Spoon remix became an early template for trance euphoria.'),
  node('cosmic-baby', 'Cosmic Baby', 1991, 'Berlin', 'trance', 'artist', 'Classical futurist', 'Harald Blüchel translated classical harmony and electronic sequencing into rave architecture.'),
  node('jam-spoon', 'Jam & Spoon', 1992, 'Frankfurt', 'trance', 'collective', 'Epic trance', 'Their records joined psychedelic atmosphere, long builds, and melodic release.'),
  node('hardfloor', 'Hardfloor', 1992, 'Düsseldorf', 'trance', 'collective', 'Acid architecture', 'The duo turned interlocking TB-303 lines into monumental long-form structures.', 'https://www.discogs.com/artist/586-Hardfloor', 'Track the two acid lines as they answer and overtake one another.'),
  node('energy-52', 'Energy 52', 1993, 'Frankfurt', 'trance', 'collective', 'Balearic trance', 'Cafe del Mar became one of trance’s most durable melodic motifs.'),
  node('art-of-trance', 'Art of Trance', 1993, 'London', 'trance', 'artist', 'Acid trance', 'Simon Berry fused psychedelic melody with fluid 303 movement through Platipus.'),
  node('sasha', 'Sasha', 1992, 'Manchester / Ibiza', 'trance', 'artist', 'Progressive narrative', 'Long-form mixing helped define progressive house and trance as patient narrative practices.'),
  node('digweed', 'John Digweed', 1993, 'London', 'trance', 'artist', 'Progressive depth', 'Deep, controlled programming made gradual development central to progressive club music.'),
  node('hallucinogen', 'Hallucinogen', 1993, 'London / Goa', 'trance', 'artist', 'Goa psychedelia', 'Simon Posford’s dense synthesis became a landmark of Goa and psychedelic trance.'),
  node('tb303', 'Roland TB-303', 1981, 'Hamamatsu / Chicago', 'infrastructure', 'machine', 'Acid bass synthesizer', 'A failed bass accompaniment machine whose resonant filter became acid’s defining voice.'),
  node('tr808', 'Roland TR-808', 1980, 'Hamamatsu', 'infrastructure', 'machine', 'Analog drum machine', 'Its synthetic kick, clap, and cowbell shaped electro, house, techno, and countless descendants.'),
  node('tr909', 'Roland TR-909', 1983, 'Hamamatsu', 'infrastructure', 'machine', 'Hybrid drum machine', 'Punchy analog drums and MIDI timing became infrastructure for house and techno.'),
  node('tresor', 'Tresor', 1991, 'Berlin', 'europe-uk', 'venue', 'Detroit-Berlin conduit', 'The club and label forged a durable exchange between Detroit and post-wall Berlin.'),
  node('bleep', 'LFO', 1990, 'Leeds', 'europe-uk', 'collective', 'UK bleep', 'Sub-bass, sparse electronics, and Northern club culture created a distinct UK mutation.'),
  node('warp', 'Warp Records', 1989, 'Sheffield', 'europe-uk', 'label', 'Electronic platform', 'Warp carried bleep into ambient techno and exploratory electronic listening music.'),
  node('orbital', 'Orbital', 1989, 'Sevenoaks / London', 'europe-uk', 'collective', 'Live rave electronics', 'The Hartnoll brothers brought melodic techno and live improvisation to rave scale.'),
  node('aphex', 'Aphex Twin', 1991, 'Cornwall', 'europe-uk', 'artist', 'Ambient-techno mutation', 'Richard D. James connected acid, rave, ambient, and idiosyncratic machine composition.'),
  node('emmanuel-top', 'Emmanuel Top', 1994, 'Tourcoing', 'europe-uk', 'artist', 'Acid techno-trance', 'Severe repetition and 303 pressure blurred acid techno and trance.'),
  node('melbourne-city', 'Melbourne', 2010, 'Melbourne / Naarm', 'global-cities', 'city', 'Independent electronic-music infrastructure', 'A documented home for Melbourne/Naarm-based label infrastructure in this atlas.'),
  node('butter-sessions', 'Butter Sessions', 2010, 'Melbourne / Naarm', 'global-cities', 'label', 'Independent label', 'A Melbourne/Naarm-based label founded by Sleep D.'),
  node('sleep-d', 'Sleep D', 2010, 'Melbourne / Naarm', 'global-cities', 'collective', 'Artist and label founder', 'The label’s catalogue identifies Sleep D as its founder and includes its releases.'),
  node('london-city', 'London', 1988, 'London', 'global-cities', 'city', 'Acid-house and rave record', 'A documented London city record focused on acid house, jungle, Shoom, the KLF, Orbital, and the TB-303.'),
  node('shoom', 'Shoom', 1987, 'London', 'global-cities', 'venue', 'Acid-house venue', 'A documented London venue in the 1988 acid-house summer.'),
  node('berlin-city', 'Berlin', 1991, 'Berlin', 'global-cities', 'city', 'Techno infrastructure record', 'A documented Berlin city record focused on Tresor, Tresor Records, Berghain, and Ostgut Ton.'),
  node('tresor-records', 'Tresor Records', 1991, 'Berlin', 'global-cities', 'label', 'Berlin techno label', 'Tresor’s official history records the label’s 1991 founding alongside the Berlin venue.'),
]

const rel = (from: string, to: string, type: Relationship['type'] = 'influenced', confidence: Relationship['confidence'] = 'documented', sourceIds = ['energy-flash-global']): Relationship => ({ from, to, type, confidence, sourceIds })
export const globalRelationships: Relationship[] = [
  rel('mojo', 'atkins', 'influenced', 'documented', ['techno-rebels']), rel('cybotron', 'atkins', 'member-of', 'documented', ['techno-rebels']), rel('atkins', 'may'), rel('atkins', 'saunderson'), rel('atkins', 'ur'), rel('ur', 'mills', 'member-of'), rel('ur', 'hood', 'member-of'), rel('ur', 'drexciya', 'released-on'), rel('may', 'carl-craig'), rel('drexciya', 'stingray'),
  rel('chicago-city', 'warehouse', 'shared-scene', 'documented', ['last-night-dj']), rel('warehouse', 'knuckles', 'member-of', 'documented', ['last-night-dj']), rel('chicago-city', 'music-box', 'shared-scene', 'documented', ['last-night-dj']), rel('music-box', 'ron-hardy', 'member-of', 'documented', ['last-night-dj']), rel('ron-hardy', 'phuture', 'influenced', 'documented', ['energy-flash-global']), rel('tb303', 'phuture'), rel('phuture', 'trax', 'released-on'), rel('knuckles', 'larry-heard', 'shared-scene'), rel('larry-heard', 'marshall-jefferson', 'shared-scene'), rel('dance-mania', 'dj-deeon', 'released-on'), rel('dj-deeon', 'rp-boo', 'influenced', 'editorial'),
  rel('phuture', 'hardfloor', 'influenced'), rel('tb303', 'hardfloor'), rel('hardfloor', 'emmanuel-top', 'shared-scene'), rel('hardfloor', 'art-of-trance', 'influenced', 'editorial'), rel('dance-2-trance', 'jam-spoon', 'shared-scene'), rel('age-of-love', 'jam-spoon', 'collaborated'), rel('cosmic-baby', 'energy-52', 'shared-scene'), rel('frankfurt', 'dance-2-trance', 'shared-scene'), rel('frankfurt', 'jam-spoon', 'shared-scene'), rel('frankfurt', 'energy-52', 'shared-scene'), rel('sasha', 'digweed', 'collaborated'), rel('art-of-trance', 'hallucinogen', 'shared-scene', 'editorial'),
  rel('atkins', 'tresor', 'released-on'), rel('mills', 'tresor', 'released-on'), rel('hood', 'tresor', 'released-on'), rel('tr808', 'cybotron', 'influenced', 'editorial'), rel('tr909', 'knuckles', 'influenced', 'editorial'), rel('tr909', 'ur', 'influenced', 'editorial'), rel('bleep', 'warp', 'released-on', 'documented', ['warp-history']), rel('warp', 'aphex', 'released-on', 'documented', ['warp-history']), rel('bleep', 'orbital', 'shared-scene', 'editorial'), rel('orbital', 'sasha', 'shared-scene', 'editorial'),
  rel('melbourne-city', 'butter-sessions', 'shared-scene', 'documented', ['butter-sessions-global']), rel('butter-sessions', 'sleep-d', 'released-on', 'documented', ['butter-sessions-global']),
  rel('london-city', 'shoom', 'shared-scene', 'documented', ['altered-state']), rel('london-city', 'orbital', 'shared-scene', 'documented', ['energy-flash-global']), rel('london-city', 'tb303', 'shared-scene', 'documented', ['altered-state']),
  rel('berlin-city', 'tresor', 'shared-scene', 'documented', ['tresor-berlin-global']), rel('berlin-city', 'tresor-records', 'shared-scene', 'documented', ['tresor-berlin-global']),
]

export const sceneMeta: Record<GlobalScene, { label: string; color: string }> = {
  detroit: { label: 'Detroit', color: '#56f5ce' }, chicago: { label: 'Chicago', color: '#ff8c68' }, trance: { label: 'Trance continuum', color: '#a98cff' }, 'europe-uk': { label: 'Europe / UK rave', color: '#5aa8ff' }, infrastructure: { label: 'Machines', color: '#e9ff58' }, 'global-cities': { label: 'City archives', color: '#ff78c8' },
}
