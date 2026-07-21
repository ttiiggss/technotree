import type { Citation, Source } from '../types/archive'

type CitationSource = Source & { author: string; accessed: string; note: string }

export const citationSources: CitationSource[] = [
{id:'roland-machines',title:'Roland 50th Anniversary: Innovation',publisher:'Roland',author:'Roland Editorial',url:'https://www.roland.com/global/promos/roland_50th_anniversary/innovation/',accessed:'2026-07-15',note:'Manufacturer history and technical context.'},
{id:'sicko-2009',title:'Techno Rebels',publisher:'Wayne State University Press',author:'Dan Sicko',published:'2009',url:'https://www.wsupress.wayne.edu/books/detail/techno-rebels',accessed:'2026-07-15',note:'Detroit techno history.'},
{id:'brewster-broughton',title:'Last Night a DJ Saved My Life',publisher:'Grove Press',author:'Bill Brewster and Frank Broughton',published:'2000',url:'https://www.groveatlantic.com/book/last-night-a-dj-saved-my-life/',accessed:'2026-07-15',note:'DJ, club, and house history.'},
{id:'reynolds-energy',title:'Energy Flash',publisher:'Faber & Faber',author:'Simon Reynolds',published:'1998 / revised 2013',url:'https://www.simonreynolds.net/books/energy-flash/',accessed:'2026-07-15',note:'Rave, techno, acid, and trance history.'},
{id:'collin-altered-state',title:'Altered State',publisher:'Serpent’s Tail',author:'Matthew Collin',published:'2009',url:'https://www.serpents-tail.com/altered-state.html',accessed:'2026-07-16',note:'UK acid-house and rave history.'},
{id:'mess-about',title:'About MESS',publisher:'Melbourne Electronic Sound Studio',author:'MESS',url:'https://mess.foundation/about/',accessed:'2026-07-16',note:'Contemporary institutional context for Melbourne electronic-music practice and instrument access.'},
{id:'butter-sessions-bandcamp',title:'Butter Sessions',publisher:'Butter Sessions',author:'Butter Sessions',url:'https://buttersessions.bandcamp.com/',accessed:'2026-07-16',note:'Label profile and catalogue maintained by the label.'},
{id:'ken-ishii-bio',title:'Official Photos & Bio',publisher:'Ken Ishii',author:'Ken Ishii',url:'https://kenishii.com/official-photos-bio/',accessed:'2026-07-21',note:'Official career biography and release chronology.'},
{id:'studio4c-extra',title:'EXTRA',publisher:'STUDIO4°C',author:'STUDIO4°C',url:'https://www.studio4c.co.jp/works/en/pages/02.html',accessed:'2026-07-21',note:'Studio production record for Ken Ishii’s music clip.'},
{id:'takkyu-ishino-bio',title:'Biography',publisher:'Takkyu Ishino',author:'Takkyu Ishino',url:'https://takkyuishino.com/',accessed:'2026-07-21',note:'Official biography covering releases, DJ activity, and WIRE.'},
{id:'wata-igarashi-bandcamp',title:'My Supernova',publisher:'Dekmantel Records',author:'Dekmantel Records',url:'https://wataigarashi.bandcamp.com/album/my-supernova',accessed:'2026-07-21',note:'Label release page and artist profile identifying Wata Igarashi as Tokyo, Japan.'},
{id:'contact-announcement',title:'Important Announcement',publisher:'Contact',author:'Contact',published:'2022-03-24',url:'https://www.contacttokyo.com/news/40626/',accessed:'2026-07-21',note:'Venue announcement of Contact’s closure and Shibuya address.'},
{id:'resident-advisor-contact',title:'Tokyo club Contact to close in September',publisher:'Resident Advisor',author:'Carlos Hawthorn',published:'2022-03-24',url:'https://ra.co/news/77011',accessed:'2026-07-21',note:'Independent reporting on Contact’s opening, closure, Tokyo location, and bookings.'},
{id:'mess-steve-law',title:'Steve Law',publisher:'Melbourne Electronic Sound Studio',author:'MESS',url:'https://mess.foundation/artist-profile/steve-law/',accessed:'2026-07-21',note:'Institutional artist profile covering Steve Law and Zen Paradox.'},
{id:'finn-planet-melbourne',title:'Planet Melbourne',publisher:'Finn Audio Music',author:'Finn Audio Music',url:'https://finnaudiomusic.bandcamp.com/album/planet-melbourne',accessed:'2026-07-21',note:'Melbourne label statement on Zen Paradox, Voiteck, and Melbourne techno.'},
{id:'voiteck-bandcamp',title:'[trk21] Independiente ep',publisher:'Voiteck tD5',author:'Voiteck tD5',url:'https://voiteck.bandcamp.com/album/trk21-independiente-ep',accessed:'2026-07-21',note:'Artist-operated release page and Melbourne profile.'},
{id:'psy-harmonics-eternal',title:'Eternal Brainwave',publisher:'Psy-Harmonics',author:'Psy-Harmonics',url:'https://psy-harmonics.bandcamp.com/album/eternal-brainwave',accessed:'2026-07-21',note:'Original label catalogue page for Zen Paradox’s debut album.'},
{id:'vice-melbourne-rave',title:'“We Knew How Underground It Was”: The Birth of Melbourne’s Rave Scene',publisher:'VICE',author:'Arielle Richards',published:'2022-12-12',url:'https://www.vice.com/en/article/we-knew-how-underground-it-was-the-birth-of-melbournes-rave-scene/',accessed:'2026-07-21',note:'Oral-history reporting on Melbourne’s 1990s rave culture and Global Village.'},
{id:'the-music-lounge',title:'Buckley Played There, Kylie & Hutchence Partied There: We Farewell Melb’s Iconic Lounge',publisher:'The Music',author:'Cyclone Wehner',published:'2019-04-17',url:'https://themusic.com.au/news/lounge-retrospect-cyclone/GykHDw4xMDM/17-04-19',accessed:'2026-07-21',note:'Venue history covering Lounge’s Melbourne location and electronic-music programming.'},
{id:'resident-advisor-killing-time',title:'Melbourne club Killing Time reopens after renovations',publisher:'Resident Advisor',author:'Andy Webb',published:'2021-01-21',url:'https://ra.co/news/74407',accessed:'2026-07-21',note:'Independent report on Killing Time’s Melbourne location and house/minimal programming.'},
{id:'if-records-bandcamp',title:'IF? Records: Music',publisher:'IF? Records',author:'IF? Records',url:'https://ifrecords.bandcamp.com/',accessed:'2026-07-21',note:'Label account describing IF? Records’ Melbourne establishment, local electronic-label role, and 1990s events.'},
{id:'amnesia-about',title:'About us',publisher:'Amnesia Ibiza',author:'Amnesia Ibiza',url:'https://www.amnesia.es/en/about-us',accessed:'2026-07-21',note:'Venue account identifying Amnesia as an Ibiza dancefloor with a fifty-year history.'},
{id:'cafe-del-mar-ibiza',title:'Café del Mar Ibiza',publisher:'Café del Mar',author:'Café del Mar',url:'https://cafedelmar.com/ibiza',accessed:'2026-07-21',note:'Venue account identifying the original Ibiza sunset bar, its 1980 opening, and Balearic music programming.'},
{id:'orbital-green-album',title:'Orbital (The Green Album Expanded)',publisher:'London Records',author:'Orbital',published:'2024',url:'https://orbitalofficial.bandcamp.com/album/orbital-the-green-album-expanded',accessed:'2026-07-22',note:'Official catalogue entry for Orbital’s expanded Green Album, including Chime.'},
{id:'tresor-about',title:'About',publisher:'Tresor Berlin',author:'Tresor Berlin',url:'https://tresorberlin.com/info/about/',accessed:'2026-07-22',note:'Venue history covering Tresor’s 1991 Berlin opening, label founding, and Detroit exchange.'},
{id:'berghain-contact',title:'Contact',publisher:'Berghain',author:'Berghain',url:'https://www.berghain.berlin/en/contact/',accessed:'2026-07-22',note:'Official venue page identifying Berghain’s Berlin location and Ostgut Ton label.'},
]

export const citations: Citation[] = [
{id:'machine-history',sourceId:'roland-machines',locator:'Innovation overview and rhythm-machine history',note:'Supports manufacturing dates, intended functions, and technical architecture.'},
{id:'detroit-general',sourceId:'sicko-2009',locator:'Detroit chronology and first-wave chapters',note:'Supports Detroit chronology, labels, artist roles, and first-wave context.'},
{id:'chicago-general',sourceId:'brewster-broughton',locator:'Chicago house chapters covering the Warehouse, Music Box, and early records',note:'Supports Warehouse, Music Box, early house, and acid chronology.'},
{id:'trance-general',sourceId:'reynolds-energy',locator:'Chapters on acid house, rave, and early trance',note:'Supports acid, rave, and early trance context.'},
{id:'journey-303',sourceId:'reynolds-energy',locator:'Chapters on Chicago acid and its UK and European circulation',note:'Supports the migration of Chicago acid into UK and European rave culture.'},
{id:'detroit-city-summary',sourceId:'sicko-2009',locator:'Detroit chronology, radio, and first-wave chapters',note:'Supports the summary’s account of Detroit radio, Black futurism, and independent techno infrastructure.'},
{id:'chicago-city-summary',sourceId:'brewster-broughton',locator:'Chicago house chapters covering the Warehouse, Music Box, and early acid',note:'Supports the summary’s account of Chicago club communities, independent labels, and acid-house development.'},
{id:'ibiza-balearic-exchange',sourceId:'reynolds-energy',locator:'Sections on Balearic beat and the British acid-house movement',note:'Supports Ibiza as a Balearic DJ exchange point in the British acid-house context.'},
{id:'london-acid-rave',sourceId:'collin-altered-state',locator:'Chapters covering Shoom, the 1988 acid-house summer, and early rave',note:'Supports the London acid-house and early-rave context; later genre connections in the dossier remain an editorial synthesis.'},
{id:'london-rave',sourceId:'reynolds-energy',locator:'Chapters on London acid house, rave, hardcore, and jungle',note:'Supports London and Manchester acid-house, rave, hardcore, and jungle context.'},
{id:'melbourne-electronic-continuity',sourceId:'mess-about',locator:'“MESS is for everyone” and “Pathways to Creation and Performance”',note:'Supports Melbourne’s continuing electronic-instrument and community infrastructure. Early-scene claims require dedicated oral-history and archival sources in a later pass.'},
{id:'melbourne-butter-sessions',sourceId:'butter-sessions-bandcamp',locator:'About section',note:'The label describes itself as Melbourne/Naarm based and active since 2010.'},
{id:'melbourne-sleep-d-butter',sourceId:'butter-sessions-bandcamp',locator:'About section',note:'The label identifies Sleep D as its founder.'},
{id:'melbourne-sleep-d-release',sourceId:'butter-sessions-bandcamp',locator:'Catalogue entry for “Big Sky, Liquid Sun”',note:'The label catalogue lists Sleep D’s “Big Sky, Liquid Sun”.'},
{id:'berlin-context',sourceId:'sicko-2009',locator:'Chapters on Detroit-Berlin exchange and Tresor',note:'Supports the Detroit-Berlin exchange and Tresor’s role in techno circulation.'},
{id:'frankfurt-trance-context',sourceId:'reynolds-energy',locator:'Early-trance chapters covering Frankfurt labels, clubs, and producers',note:'Supports Frankfurt’s role in early European trance and its links to techno and acid.'},
{id:'sheffield-bleep-context',sourceId:'reynolds-energy',locator:'UK bleep and Warp Records sections',note:'Supports the account of Sheffield, bleep, Warp, and bass-led electronic music.'},
{id:'brussels-new-beat-context',sourceId:'reynolds-energy',locator:'Belgian new beat and proto-trance sections',note:'Supports the account of new beat’s links to EBM, acid, techno, and early trance.'},
{id:'manchester-acid-context',sourceId:'reynolds-energy',locator:'Manchester acid-house and rave sections',note:'Supports the account of the Haçienda and Manchester’s acid-house culture.'},
{id:'rotterdam-hardcore-context',sourceId:'reynolds-energy',locator:'Hardcore and gabber sections',note:'Supports the account of Rotterdam’s hardcore and gabber scene.'},
{id:'tokyo-ken-ishii-career',sourceId:'ken-ishii-bio',locator:'Biography paragraphs covering his 1993 R&S debut and 1995 Jelly Tones release',note:'Supports Ken Ishii’s documented Japanese techno career and R&S release chronology.'},
{id:'tokyo-ken-ishii-extra',sourceId:'studio4c-extra',locator:'EXTRA work record',note:'Supports Extra as a 1996 Ken Ishii music clip directed by Koji Morimoto.'},
{id:'tokyo-takkyu-wire',sourceId:'takkyu-ishino-bio',locator:'Biography paragraph on the 1999–2013 WIRE event',note:'Supports Takkyu Ishino’s WIRE programming and the event’s introduction of overseas artists to Japan.'},
{id:'tokyo-wata-igarashi-profile',sourceId:'wata-igarashi-bandcamp',locator:'Artist profile and My Supernova credits',note:'Supports Wata Igarashi’s Tokyo, Japan profile and documented techno release.'},
{id:'tokyo-contact-operation',sourceId:'contact-announcement',locator:'Important Announcement, 24 March 2022',note:'Supports Contact’s Shibuya address, 2016 opening context, and 17 September 2022 closure.'},
{id:'tokyo-contact-context',sourceId:'resident-advisor-contact',locator:'Article body',note:'Independently supports Contact’s 2016 opening, 2022 closure, Tokyo location, and Ken Ishii booking.'},
{id:'melbourne-techno-context',sourceId:'finn-planet-melbourne',locator:'About section',note:'Supports Zen Paradox and Voiteck as Melbourne techno pioneers and the dossier’s documented techno scene label.'},
{id:'melbourne-steve-law',sourceId:'mess-steve-law',locator:'Steve Law artist profile',note:'Supports Steve Law’s Melbourne underground collaborations and formation of Zen Paradox in 1992.'},
{id:'melbourne-zen-paradox-release',sourceId:'psy-harmonics-eternal',locator:'About and credits sections',note:'Supports Eternal Brainwave as Zen Paradox’s 1993 debut, composed and programmed by Steve Law.'},
{id:'melbourne-voiteck-profile',sourceId:'voiteck-bandcamp',locator:'Artist profile and credits',note:'Supports Voiteck’s Melbourne profile and credited music production.'},
{id:'melbourne-global-village',sourceId:'vice-melbourne-rave',locator:'Section describing M.U.D.’s Global Village lease and 1993–97 raves',note:'Supports Global Village as a Footscray warehouse used for Melbourne raves from 1993 to 1997.'},
{id:'melbourne-lounge',sourceId:'the-music-lounge',locator:'Opening history and Club Filter paragraphs',note:'Supports Lounge’s Swanston Street opening and its techno, house, and breaks programming.'},
{id:'melbourne-killing-time',sourceId:'resident-advisor-killing-time',locator:'Article body',note:'Supports Killing Time as a Melbourne/Windsor venue with a long-running house and minimal program.'},
{id:'melbourne-if-records',sourceId:'if-records-bandcamp',locator:'Label profile',note:'Supports IF? Records’ Melbourne establishment in 1995, local electronic-label role, and 1990s events.'},
{id:'ibiza-amnesia',sourceId:'amnesia-about',locator:'“We are Ibiza” section and venue address',note:'Supports Amnesia as an Ibiza dance venue with a fifty-year history.'},
{id:'ibiza-cafe-del-mar',sourceId:'cafe-del-mar-ibiza',locator:'Headline and introductory paragraphs',note:'Supports Café del Mar as an Ibiza venue since 1980 with Balearic music programming.'},
{id:'london-acid-house',sourceId:'collin-altered-state',locator:'Chapters covering Shoom, the 1988 acid-house summer, and early London rave',note:'Supports acid house as a documented London scene in this dossier.'},
{id:'london-jungle',sourceId:'reynolds-energy',locator:'Chapters on London rave, breakbeat hardcore, and jungle',note:'Supports jungle as a documented London scene in this dossier.'},
{id:'london-klf',sourceId:'collin-altered-state',locator:'Chapters on the 1988 acid-house summer and the KLF’s rave interventions',note:'Supports the KLF’s place in the documented London acid-house and rave record.'},
{id:'london-orbital',sourceId:'reynolds-energy',locator:'Chapters on London rave and the British electronic continuum',note:'Supports Orbital’s place in the documented London rave record.'},
{id:'london-shoom',sourceId:'collin-altered-state',locator:'Shoom and 1988 acid-house summer chapters',note:'Supports Shoom as a London acid-house venue.'},
{id:'london-tb303',sourceId:'collin-altered-state',locator:'Chapters on acid house and the TB-303’s UK circulation',note:'Supports the TB-303’s documented role in London acid-house context.'},
{id:'london-orbital-chime',sourceId:'orbital-green-album',locator:'Track listing for “Chime (12")” and “Chime (Live)”',note:'Supports Chime as an Orbital release represented in this dossier.'},
{id:'berlin-techno',sourceId:'sicko-2009',locator:'Chapters on Detroit-Berlin exchange and Tresor',note:'Supports techno as a documented Berlin scene in this dossier.'},
{id:'berlin-tresor',sourceId:'tresor-about',locator:'History paragraph opening with 13 March 1991',note:'Supports Tresor as a Berlin venue opened in 1991.'},
{id:'berlin-tresor-records',sourceId:'tresor-about',locator:'History paragraph on Tresor Records founding in 1991',note:'Supports Tresor Records as a documented Berlin label.'},
{id:'berlin-berghain',sourceId:'berghain-contact',locator:'Venue contact address',note:'Supports Berghain as a Berlin venue.'},
{id:'berlin-ostgut-ton',sourceId:'berghain-contact',locator:'Venue navigation identifying Ostgut Ton as Berghain’s label',note:'Supports Ostgut Ton as Berghain’s documented label.'},
]

export function resolveCitations(ids: string[]) {
  return ids.flatMap((id) => {
    const citation = citations.find((entry) => entry.id === id)
    const source = citation && citationSources.find((entry) => entry.id === citation.sourceId)
    return citation && source ? [{ citation, source }] : []
  })
}

export function validateCitations() {
  const errors: string[] = []
  const sourceIds = new Set<string>()
  const citationIds = new Set<string>()

  for (const source of citationSources) {
    if (sourceIds.has(source.id)) errors.push(`Duplicate citation source: ${source.id}`)
    sourceIds.add(source.id)
    if (!source.author || !source.publisher || !source.note) errors.push(`Incomplete citation source metadata: ${source.id}`)
    if (!/^https:\/\//.test(source.url)) errors.push(`Invalid citation source URL: ${source.id}`)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(source.accessed)) errors.push(`Invalid citation source access date: ${source.id}`)
  }

  for (const citation of citations) {
    if (citationIds.has(citation.id)) errors.push(`Duplicate citation: ${citation.id}`)
    citationIds.add(citation.id)
    if (!sourceIds.has(citation.sourceId)) errors.push(`Citation has unknown source: ${citation.id}`)
    if (!citation.locator || !citation.note) errors.push(`Citation needs a locator and note: ${citation.id}`)
  }

  return errors
}
