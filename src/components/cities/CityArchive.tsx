import { useEffect, useState } from 'react'
import { cities, cityLinkCitationIds, cityLinkName, type CityLink } from '../../data/cities'
import { Breadcrumbs, SiteHeader } from '../SiteHeader'
import { CitationList, CitationMarker } from '../CitationList'

export function CityArchive({ initialId, onNavigate }: { initialId?: string; onNavigate: (path: string, scroll?: boolean) => void }) {
  const [selectedId, setSelectedId] = useState(initialId && cities.some((city) => city.id === initialId) ? initialId : 'ibiza')
  useEffect(() => {
    setSelectedId(initialId && cities.some((city) => city.id === initialId) ? initialId : 'ibiza')
  }, [initialId])
  const selected = cities.find((city) => city.id === selectedId) ?? cities[0]
  const select = (id: string) => { onNavigate(`/cities/${id}`, false); window.setTimeout(() => document.querySelector('#city-dossier')?.scrollIntoView({ behavior: 'smooth' }), 30) }
  const citationNumber = (id: string) => selected.citationIds.indexOf(id) + 1
  const markers = (ids: string[]) => ids.map((id) => <CitationMarker key={id} number={citationNumber(id)} />)
  const linkedName = (link: CityLink) => <>{cityLinkName(link)}{markers(cityLinkCitationIds(link))}</>
  return <main id="page-main" className="city-edition" tabIndex={-1}><SiteHeader edition="CITY ARCHIVE" onNavigate={onNavigate} localLinks={[{ label: 'Network', href: '#city-network' }, { label: 'Dossier', href: '#city-dossier' }]} /><Breadcrumbs current="CITIES" onNavigate={onNavigate} />
    <section className="city-hero"><span>SCENES · ROOMS · INFRASTRUCTURE</span><h1>MUSIC<br /><em>HAPPENS SOMEWHERE</em></h1><p>Cities are not decorative coordinates. Radio, property, migration, nightlife law, transport, communities, and local machines shape what becomes possible.</p><a href="#city-network">ENTER CITY NETWORK ↓</a></section>
    <section className="city-network" id="city-network"><header><span>01 / CITY INDEX</span><h2>TWELVE<br />FREQUENCIES</h2><p>Origin cities, exchange points, club laboratories, and regional mutations across electronic dance music.</p></header><div className="city-grid">{cities.map((city, index) => <button key={city.id} onClick={() => select(city.id)} className={selected.id === city.id ? 'active' : ''} style={{ '--city-color': city.accent } as React.CSSProperties}><span>{String(index + 1).padStart(2, '0')} · {city.activeFrom}</span><strong>{city.name}</strong><small>{city.country}</small><p>{city.role}</p><i /></button>)}</div></section>
    <section className="city-dossier" id="city-dossier" style={{ '--city-color': selected.accent } as React.CSSProperties}><div className="city-primary"><span>{selected.coordinates[1].toFixed(4)}° · {selected.coordinates[0].toFixed(4)}°</span><h2>{selected.name}</h2><strong>{selected.role}</strong><p>{selected.summary}{markers(selected.summaryCitationIds)}</p><CitationList ids={selected.citationIds} title="CITY REFERENCES" /></div><div className="city-connections"><section><span>ARTISTS / COLLECTIVES</span>{selected.artists.map((item) => <p key={cityLinkName(item)}>{linkedName(item)}</p>)}</section><section><span>VENUES / ROOMS</span>{selected.venues.map((item) => <p key={cityLinkName(item)}>{linkedName(item)}</p>)}</section><section><span>LABELS</span>{selected.labels.map((item) => <p key={cityLinkName(item)}>{linkedName(item)}</p>)}</section><section><span>MACHINES</span>{selected.machines.map((item) => <p key={cityLinkName(item)}>{linkedName(item)}</p>)}</section></div><aside><span>ESSENTIAL TRANSMISSIONS</span>{selected.transmissions.map((item, index) => <p key={cityLinkName(item)}><b>0{index + 1}</b>{linkedName(item)}</p>)}<span>CONNECTED SCENES</span>{selected.scenes.map((item) => <small key={cityLinkName(item)}>{linkedName(item)}</small>)}</aside></section>
  </main>
}
