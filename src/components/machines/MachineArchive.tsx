import { useEffect, useState } from 'react'
import { machines } from '../../data/machines'
import { Breadcrumbs, SiteHeader } from '../SiteHeader'
import { CitationList, CitationMarker } from '../CitationList'
import { MachinePlayground } from './MachinePlayground'

export function MachineArchive({ initialId, onNavigate }: { initialId?: string; onNavigate: (path: string, scroll?: boolean) => void }) {
  const [selectedId, setSelectedId] = useState(initialId && machines.some((machine) => machine.id === initialId) ? initialId : 'tb303')
  useEffect(() => {
    setSelectedId(initialId && machines.some((machine) => machine.id === initialId) ? initialId : 'tb303')
  }, [initialId])
  const selected = machines.find((machine) => machine.id === selectedId) ?? machines[0]
  const select = (id: string) => { onNavigate(`/machines/${id}`, false); document.querySelector('#machine-dossier')?.scrollIntoView({ behavior: 'smooth' }) }
  return <main id="page-main" className="machine-edition" tabIndex={-1}><SiteHeader edition="MACHINE ARCHIVE" onNavigate={onNavigate} localLinks={[{ label: 'Catalog', href: '#catalog' }, { label: 'Dossier', href: '#machine-dossier' }, { label: 'Lab', href: '#machine-lab' }, { label: '303 Journey', href: '#journey-link' }]} /><Breadcrumbs current="MACHINES" onNavigate={onNavigate} />
    <section className="machine-hero"><span>INSTRUMENTS · SEQUENCERS · SYSTEMS</span><h1>THE MACHINES<br /><em>ARE NOT NEUTRAL</em></h1><p>Design limits, second-hand prices, accidents, and local technique shaped electronic music as profoundly as intention.</p><a href="#catalog">OPEN MACHINE CATALOG ↓</a></section>
    <section className="machine-catalog" id="catalog"><header><span>01 / HARDWARE INDEX</span><h2>EIGHT<br />SYSTEMS</h2><p>Choose a machine to inspect its design, sonic traits, scenes, and essential transmissions.</p></header><div>{machines.map((machine, index) => <button key={machine.id} className={selected.id === machine.id ? 'active' : ''} style={{ '--machine-color': machine.accent } as React.CSSProperties} onClick={() => select(machine.id)}><span>0{index + 1} · {machine.year}</span><strong>{machine.name}</strong><small>{machine.type}</small><i /></button>)}</div></section>
    <section className="machine-dossier" id="machine-dossier" style={{ '--machine-color': selected.accent } as React.CSSProperties}><div><span>{selected.maker} · {selected.year}</span><h2>{selected.name}</h2><strong>{selected.type}</strong><p>{selected.summary}<CitationMarker number={1} /></p><div className="machine-traits">{selected.traits.map((trait) => <span key={trait}>{trait}</span>)}</div><CitationList ids={['machine-history']} /></div><aside><span>CONNECTED SCENES</span>{selected.scenes.map((scene) => <p key={scene}>{scene}</p>)}<span>ESSENTIAL TRANSMISSIONS</span>{selected.transmissions.map((track, index) => <p key={track}><b>0{index + 1}</b>{track}</p>)}</aside></section>
    <section className="machine-lab acid-journey" id="machine-lab" style={{ '--machine-color': selected.accent } as React.CSSProperties}><header><span>02 / ORIGINAL SYNTHESIS STUDY</span><h2>{selected.name}<br /><em>INTERACTIVE PRACTICE</em></h2><p>Listen to an original, parameter-driven signal chain designed for this archive. It does not reproduce the hardware or use sampled recordings.</p></header><MachinePlayground key={selected.id} machine={selected} /></section>
    <section className="machine-journey-link" id="journey-link"><span>03 / FOLLOW THE SIGNAL</span><h2>FROM FAILED PRODUCT<br />TO GLOBAL LANGUAGE</h2><p>The TB-303 journey traces Chicago acid through London, Düsseldorf, European trance, and Goa.</p><button onClick={() => onNavigate('/journey/tb303')}>OPEN THE 303 JOURNEY →</button></section>
  </main>
}
