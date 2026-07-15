import { detroitBranches } from '../../data/expansions'
import { BranchMap } from '../expansions/BranchMap'

export function DetroitChapter({ onSelect }: { onSelect: (id: string) => void }) {
  return <section className="expansion-field detroit-editorial" id="chapter">
    <header><span>01 / BRANCH MAP</span><h2>DETROIT<br />IS THE NETWORK</h2><p>Six chapters through radio, first-wave labels, collective resistance, electro mythology, and an unfinished living continuum.</p></header>
    <BranchMap branches={detroitBranches} onSelect={onSelect} />
  </section>
}
