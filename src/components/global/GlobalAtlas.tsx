import { useEffect, useMemo, useState } from 'react'
import { globalNodes, globalRelationships, globalSources, sceneMeta, type GlobalScene } from '../../data/global'
import { getLineage } from '../../lib/archive'
import { AcidJourney } from './AcidJourney'
import { SiteHeader } from '../SiteHeader'

const sceneOrder: GlobalScene[] = ['infrastructure', 'detroit', 'chicago', 'trance', 'europe-uk', 'global-cities']
const kindGlyph = { artist: '●', collective: '◆', label: '■', institution: '⬡', machine: '✦', city: '◎', venue: '▰' }

export function GlobalAtlas({ initialId, onNavigate }: { initialId?: string; onNavigate: (path: string, scroll?: boolean) => void }) {
  const [selectedId, setSelectedId] = useState(initialId && globalNodes.some((node) => node.id === initialId) ? initialId : 'tb303')
  useEffect(() => {
    setSelectedId(initialId && globalNodes.some((node) => node.id === initialId) ? initialId : 'tb303')
  }, [initialId])
  const [scene, setScene] = useState<GlobalScene | 'all'>('all')
  const [kind, setKind] = useState<string>('all')
  const [query, setQuery] = useState('')
  const selected = globalNodes.find((node) => node.id === selectedId) ?? globalNodes[0]
  const lineage = getLineage(selected.id, globalRelationships)
  const filtered = useMemo(() => globalNodes.filter((node) => (scene === 'all' || node.scene === scene) && (kind === 'all' || node.kind === kind) && (!query || `${node.name} ${node.role} ${node.city}`.toLowerCase().includes(query.toLowerCase()))), [scene, kind, query])
  const visible = new Set(filtered.map((node) => node.id))
  const years = globalNodes.map((node) => node.year)
  const minYear = Math.min(...years)
  const maxYear = Math.max(...years)
  const x = (year: number) => 7 + ((year - minYear) / (maxYear - minYear)) * 86
  const y = (nodeScene: GlobalScene) => 8 + sceneOrder.indexOf(nodeScene) * (84 / (sceneOrder.length - 1))
  const select = (id: string) => onNavigate(`/signal/${id}`, false)

  return <main id="page-main" className="global-edition" tabIndex={-1}>
    <SiteHeader edition="GLOBAL GENEALOGY" onNavigate={onNavigate} localLinks={[{label:'Atlas',href:'#global-field'},{label:'Machines',href:'#machine-entry'},{label:'303 Journey',href:'#tb303-journey'}]} />
    <section className="global-hero"><span>CONNECTED FIELD · EDITIONS 002—005</span><h1>ONE CIRCUIT.<br /><em>MANY ORIGINS.</em></h1><p>Detroit techno, Chicago house, trance, acid, machines, and the European rave continuum share history without collapsing into one lineage.</p><a href="#global-field">ENTER GLOBAL ATLAS ↓</a></section>
    <section className="discovery-strip"><button data-testid="discover-cities" onClick={()=>onNavigate('/cities')}><strong>CITY ARCHIVE</strong><small>IBIZA · LONDON · MELBOURNE</small></button><button data-testid="discover-machines" id="machine-entry" onClick={()=>onNavigate('/machines')}><strong>MACHINE ARCHIVE</strong><small>303 · 808 · 909</small></button><button onClick={()=>onNavigate('/journey/tb303')}><strong>GUIDED JOURNEYS</strong><small>FOLLOW THE ACID LINE</small></button><button data-testid="discover-editions" onClick={()=>onNavigate('/detroit')}><strong>FIELD EDITIONS</strong><small>DETROIT · CHICAGO · TRANCE</small></button><button onClick={()=>onNavigate('/methodology')}><strong>METHODOLOGY</strong><small>SOURCES · CORRECTIONS</small></button></section><section className="global-field" id="global-field">
      <header><span>01 / UNIFIED GENEALOGY</span><h2>CROSS THE<br />SIGNALS</h2><p>Choose a node to reveal its ancestors and descendants. The overview is rendered semantically so every signal remains reachable without WebGL.</p></header>
      <div className="global-controls"><label><span aria-hidden="true">⌕</span><span className="sr-only">Search global archive</span><input aria-label="Search global archive" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="SEARCH GLOBAL ARCHIVE" /></label><div role="group" aria-label="Filter by scene">{(['all', ...sceneOrder] as const).map((id) => <button aria-pressed={scene === id} key={id} onClick={() => setScene(id)}>{id === 'all' ? 'All scenes' : sceneMeta[id].label}</button>)}</div><select value={kind} onChange={(event) => setKind(event.target.value)} aria-label="Filter entity type"><option value="all">All entity types</option>{Object.keys(kindGlyph).map((entry) => <option key={entry}>{entry}</option>)}</select></div>
      <p id="global-atlas-instructions" className="sr-only">Filter the archive, then use the signal buttons to select an entity and update the dossier below.</p><div id="global-atlas-status" className="sr-only" role="status">Showing {filtered.length} of {globalNodes.length} signals.</div><div className="global-map" role="region" aria-label="Global electronic music genealogy" aria-describedby="global-atlas-instructions global-atlas-status">
        <svg viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true"><defs><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#8a928b" /></marker></defs>{sceneOrder.map((id) => <line key={id} x1="35" x2="965" y1={y(id) * 6} y2={y(id) * 6} stroke={sceneMeta[id].color} opacity=".13" />)}{globalRelationships.map((relationship, index) => {
          if (!visible.has(relationship.from) || !visible.has(relationship.to)) return null
          const from = globalNodes.find((node) => node.id === relationship.from)!
          const to = globalNodes.find((node) => node.id === relationship.to)!
          const active = lineage.related.has(from.id) && lineage.related.has(to.id)
          return <path key={index} d={`M${x(from.year) * 10},${y(from.scene) * 6} C${(x(from.year) + 7) * 10},${y(from.scene) * 6} ${(x(to.year) - 7) * 10},${y(to.scene) * 6} ${x(to.year) * 10},${y(to.scene) * 6}`} fill="none" stroke={active ? '#e9ff58' : '#66706a'} opacity={active ? .75 : .18} strokeWidth={active ? 2 : 1} strokeDasharray={relationship.confidence === 'editorial' ? '5 5' : undefined} markerEnd="url(#arrow)" />
        })}</svg>
        {sceneOrder.map((id) => <span key={id} className="global-lane" style={{ top: `${y(id) - 3}%`, color: sceneMeta[id].color }}>{sceneMeta[id].label}</span>)}
        {filtered.map((node) => <button aria-pressed={selected.id === node.id} key={node.id} className={`global-node ${lineage.related.has(node.id) ? 'related' : ''} ${selected.id === node.id ? 'selected' : ''}`} style={{ left: `${x(node.year)}%`, top: `${y(node.scene)}%`, '--node-color': sceneMeta[node.scene].color } as React.CSSProperties} onClick={() => select(node.id)} title={`${node.name}, ${node.year}, ${node.role}`}><i aria-hidden="true">{kindGlyph[node.kind]}</i><span>{node.name}</span></button>)}
      </div>
      <div className="global-dossier" aria-live="polite"><div><span>{selected.year} · {selected.kind} · {selected.city}</span><h3>{selected.name}</h3><p>{selected.summary}</p>{selected.listenFor ? <blockquote><b>LISTEN FOR</b>{selected.listenFor}</blockquote> : null}</div><aside><span>LINEAGE READOUT</span><p>{lineage.ancestors.size} ancestors · {lineage.descendants.size} descendants</p><strong>{selected.role}</strong>{selected.listen ? <a href={selected.listen} target="_blank" rel="noreferrer">OPEN DISCOGRAPHY ↗</a> : null}</aside></div>
    </section>
    <AcidJourney />
    <section className="methodology global-method"><span>03 / METHODOLOGY</span><h2>THE MAP<br />IS AN ARGUMENT</h2><p>Solid connections are documented; dashed connections are editorial readings. Shared scenes do not necessarily imply direct influence, and genres remain porous.</p><div>{globalSources.map((source) => <p key={source.id}><strong>{source.title}</strong><span>{source.publisher}</span><a href={source.url} target="_blank" rel="noreferrer">SOURCE ↗</a></p>)}</div></section>
    <section className="edition-launchpad"><span>03 / FIELD EDITIONS</span><div><button onClick={() => onNavigate('/detroit')}><b>002</b><strong>DETROIT</strong><small>Techno · Electro · Minimal</small></button><button onClick={() => onNavigate('/trance')}><b>003</b><strong>TRANCE</strong><small>Progressive · Acid · Goa</small></button><button onClick={() => onNavigate('/chicago')}><b>004</b><strong>CHICAGO</strong><small>House · Acid · Footwork</small></button></div></section>
  </main>
}
