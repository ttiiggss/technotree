import { branches, relationships, sources } from '../../data/detroit'
import type { ArchiveNode } from '../../types/archive'
import { CitationList, CitationMarker } from '../CitationList'

export function Dossier({ node, index, onTrace }: { node: ArchiveNode; index: number; onTrace: () => void }) {
  const nodeRelationships = relationships.filter((relationship) => relationship.from === node.id || relationship.to === node.id)
  const sourceIds = new Set(nodeRelationships.flatMap((relationship) => relationship.sourceIds))
  const nodeSources = sources.filter((source) => sourceIds.has(source.id))
  return <section className="dossier" id="profile" aria-live="polite">
    <div className="dossier-index">{String(index + 1).padStart(2, '0')}<span>/ 37</span></div>
    <div className="dossier-main">
      <div className="signal-label" style={{ color: branches[node.branch].css }}>● ACTIVE SIGNAL · {node.year} · {node.kind}</div>
      <h2>{node.name}</h2>
      <div className="facts"><span>ORIGIN<strong>{node.city}</strong></span><span>FREQUENCY<strong>{branches[node.branch].label}</strong></span><span>FUNCTION<strong>{node.role}</strong></span></div>
      {node.aliases?.length ? <p className="aliases">TRANSMITS AS · {node.aliases.join(' / ')}</p> : null}
      <p>{node.summary}<CitationMarker number={1} /></p>
      <CitationList ids={['detroit-general']} />
      <button className="trace-action" onClick={onTrace}>TRACE THIS SIGNAL <span>↗</span></button>
    </div>
    <aside className="releases">
      <span>ESSENTIAL TRANSMISSIONS</span>
      {node.releases?.map((release, releaseIndex) => <div className="release" key={release.title}><b>0{releaseIndex + 1}</b><span>{release.title}<small>{release.year} · {release.label}</small></span></div>)}
      {!node.releases?.length ? <p>Institutional signal. Follow its relationships in the atlas.</p> : null}
      <span className="source-title">REFERENCE SIGNALS</span>
      {nodeSources.map((source) => <a key={source.id} href={source.url} target="_blank" rel="noreferrer">{source.title}<small>{source.publisher}</small></a>)}
    </aside>
  </section>
}
