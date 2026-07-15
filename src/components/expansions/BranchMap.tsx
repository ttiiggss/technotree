import type { ExpansionBranch } from '../../data/expansions'

export function BranchMap({ branches, onSelect }: { branches: ExpansionBranch[]; onSelect?: (id: string) => void }) {
  return <div className="branch-stack">{branches.map((branch, branchIndex) => <article key={branch.id} style={{ '--branch-color': branch.color } as React.CSSProperties}>
    <div className="branch-intro"><span>0{branchIndex + 1} · {branch.years}</span><h3>{branch.name}</h3><p>{branch.thesis}</p><small>LABELS · {branch.labels.join(' / ')}</small></div>
    <div className="branch-artists">{branch.artists.map((artist) => {
      const content = <><span>{artist.year}</span><strong>{artist.name}</strong><small>{artist.city}</small><p>{artist.note}</p>{artist.id && onSelect ? <i>OPEN SIGNAL ↗</i> : null}</>
      return artist.id && onSelect ? <button key={`${branch.id}-${artist.name}`} onClick={() => onSelect(artist.id!)}>{content}</button> : <div key={`${branch.id}-${artist.name}`}>{content}</div>
    })}</div>
    <aside><span>ESSENTIAL TRANSMISSIONS</span>{branch.transmissions.map((item, index) => <p key={item}><b>0{index + 1}</b>{item}</p>)}</aside>
  </article>)}</div>
}
