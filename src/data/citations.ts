import type { Citation, Source } from '../types/archive'
export const citationSources: Source[]=[
{id:'roland-machines',title:'Roland 50th Anniversary: Innovation',publisher:'Roland',author:'Roland Editorial',url:'https://www.roland.com/global/promos/roland_50th_anniversary/innovation/',accessed:'2026-07-15',note:'Manufacturer history and technical context.'},
{id:'sicko-2009',title:'Techno Rebels',publisher:'Wayne State University Press',author:'Dan Sicko',published:'2009',url:'https://www.wsupress.wayne.edu/books/detail/techno-rebels',accessed:'2026-07-15',note:'Detroit techno history.'},
{id:'brewster-broughton',title:'Last Night a DJ Saved My Life',publisher:'Grove Press',author:'Bill Brewster and Frank Broughton',published:'2000',url:'https://www.groveatlantic.com/book/last-night-a-dj-saved-my-life/',accessed:'2026-07-15',note:'DJ, club, and house history.'},
{id:'reynolds-energy',title:'Energy Flash',publisher:'Faber & Faber',author:'Simon Reynolds',published:'1998 / revised 2013',url:'https://www.simonreynolds.net/books/energy-flash/',accessed:'2026-07-15',note:'Rave, techno, acid, and trance history.'}]
export const citations:Citation[]=[
{id:'machine-history',sourceId:'roland-machines',note:'Supports manufacturing dates, intended functions, and technical architecture.'},
{id:'detroit-general',sourceId:'sicko-2009',note:'Supports Detroit chronology, labels, artist roles, and first-wave context.'},
{id:'chicago-general',sourceId:'brewster-broughton',note:'Supports Warehouse, Music Box, early house, and acid chronology.'},
{id:'trance-general',sourceId:'reynolds-energy',note:'Supports acid, rave, and early trance context.'},
{id:'journey-303',sourceId:'reynolds-energy',note:'Supports the migration of Chicago acid into UK and European rave culture.'},
{id:'ibiza-context',sourceId:'reynolds-energy',note:'Supports Ibiza’s role in British acid-house and Balearic club exchange.'},
{id:'london-rave',sourceId:'reynolds-energy',note:'Supports London and Manchester acid-house, rave, hardcore, and jungle context.'},
{id:'melbourne-electronic',sourceId:'reynolds-energy',note:'Provisional contextual reference; Melbourne-specific oral histories remain an editorial research priority.'},
{id:'berlin-context',sourceId:'sicko-2009',note:'Supports the Detroit-Berlin exchange and Tresor’s role in techno circulation.'}]
export function resolveCitations(ids:string[]){return ids.map(id=>citations.find(c=>c.id===id)).filter(Boolean).map(citation=>({citation:citation!,source:citationSources.find(source=>source.id===citation!.sourceId)!}))}
