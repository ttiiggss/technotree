import { useMemo, useState } from 'react'
import { getLineage } from '../../lib/archive'
import type { EditionId, EditionProfile } from '../../data/editionArchive'
import type { Relationship } from '../../types/archive'

export function EditionAtlas({ edition, profiles, relationships, selectedId, onSelect }: { edition: EditionId; profiles: EditionProfile[]; relationships: Relationship[]; selectedId: string; onSelect: (id: string) => void }) {
  const [trace, setTrace] = useState(false)
  const lineage = useMemo(() => getLineage(selectedId, relationships), [selectedId, relationships])
  const branches = [...new Set(profiles.map((profile) => profile.branchId))]
  const min = Math.min(...profiles.map((profile) => profile.year))
  const max = Math.max(...profiles.map((profile) => profile.year))
  const x = (year: number) => 8 + ((year - min) / Math.max(1, max - min)) * 84
  const y = (branch: string) => 15 + branches.indexOf(branch) * (70 / Math.max(1, branches.length - 1))
  const profileById = new Map(profiles.map((profile) => [profile.id, profile]))

  return <section className={`edition-atlas ${edition}-edition-atlas`} id="edition-atlas">
    <header><span>02 / LINEAGE FIELD</span><h2>FOLLOW THE<br />FREQUENCY</h2><p>Select a signal to reveal its profile. Trace mode isolates editorial ancestors and descendants within this edition.</p></header>
    <div className="edition-atlas-toolbar"><span>{profiles.length} SIGNALS · {relationships.length} PATHS</span><button aria-pressed={trace} onClick={() => setTrace(!trace)}>◎ TRACE {trace ? 'ON' : 'OFF'}</button></div>
    <div className="edition-atlas-map">
      <svg viewBox="0 0 1000 540" preserveAspectRatio="none" aria-hidden="true">{branches.map((branch) => <line key={branch} x1="40" x2="960" y1={y(branch) * 5.4} y2={y(branch) * 5.4} stroke={profiles.find((profile) => profile.branchId === branch)?.color} opacity=".15" />)}{relationships.map((relationship, index) => {
        const from = profileById.get(relationship.from); const to = profileById.get(relationship.to)
        if (!from || !to) return null
        const active = !trace || (lineage.related.has(from.id) && lineage.related.has(to.id))
        return <path key={index} d={`M${x(from.year) * 10},${y(from.branchId) * 5.4} C${(x(from.year) + 8) * 10},${y(from.branchId) * 5.4} ${(x(to.year) - 8) * 10},${y(to.branchId) * 5.4} ${x(to.year) * 10},${y(to.branchId) * 5.4}`} fill="none" stroke={active ? '#e9ff58' : '#657069'} opacity={active ? .65 : .08} strokeDasharray={relationship.confidence === 'editorial' ? '5 5' : undefined} />
      })}</svg>
      {branches.map((branch) => <span className="edition-lane" key={branch} style={{ top: `${y(branch) - 5}%`, color: profiles.find((profile) => profile.branchId === branch)?.color }}>{profiles.find((profile) => profile.branchId === branch)?.branchName}</span>)}
      {profiles.map((profile) => <button key={profile.id} className={`${profile.id === selectedId ? 'selected' : ''} ${!trace || lineage.related.has(profile.id) ? 'related' : 'dimmed'}`} style={{ left: `${x(profile.year)}%`, top: `${y(profile.branchId)}%`, '--profile-color': profile.color } as React.CSSProperties} onClick={() => onSelect(profile.id)}><i />{profile.name}</button>)}
    </div>
  </section>
}
