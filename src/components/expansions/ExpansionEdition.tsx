import type { ExpansionBranch } from '../../data/expansions'
import { BranchMap } from './BranchMap'
import { useEffect, useMemo, useState } from 'react'
import { editionProfiles, editionRelationships, type EditionId } from '../../data/editionArchive'
import { EditionAtlas } from './EditionAtlas'
import { EditionDossier } from './EditionDossier'
import { Breadcrumbs, SiteHeader } from '../SiteHeader'

export function ExpansionEdition({ edition, initialId, title, outline, intro, branches, sources, onNavigate }: { edition: string; initialId?: string; title: string; outline: string; intro: string; branches: ExpansionBranch[]; sources: { title: string; publisher: string }[]; onNavigate: (path: string, scroll?: boolean) => void }) {
  const editionId: EditionId = edition.includes('CHICAGO') ? 'chicago' : 'trance'
  const profiles = useMemo(() => editionProfiles.filter((profile) => profile.edition === editionId), [editionId])
  const [selectedId, setSelectedId] = useState(initialId && profiles.some((profile) => profile.id === initialId) ? initialId : profiles[0].id)
  useEffect(() => {
    setSelectedId(initialId && profiles.some((profile) => profile.id === initialId) ? initialId : profiles[0].id)
  }, [initialId, profiles])
  const selected = profiles.find((profile) => profile.id === selectedId) ?? profiles[0]
  const select = (id: string) => {
    onNavigate(`/${editionId}/signal/${id}`, false)
    window.setTimeout(() => document.querySelector('#edition-profile')?.scrollIntoView({ behavior: 'smooth' }), 30)
  }
  return <main id="page-main" className="expansion-edition" tabIndex={-1}>
    <SiteHeader edition={edition} onNavigate={onNavigate} localLinks={[{label:'Story',href:'#field'},{label:'Atlas',href:'#edition-atlas'},{label:'Dossier',href:'#edition-profile'},{label:'Sources',href:'#edition-sources'}]}/><Breadcrumbs current={editionId.toUpperCase()} onNavigate={onNavigate}/>
    <section className="expansion-hero"><span>{edition} · SOURCE-AWARE INTERLUDE</span><h1>{title}<br /><em>{outline}</em></h1><p>{intro}</p><a href="#field">ENTER FIELD ↓</a><div className="phase-rings" aria-hidden="true"><i /><i /><i /></div></section>
    <section className="expansion-field" id="field"><header><span>01 / BRANCH MAP</span><h2>SEMANTIC<br />DRIFT</h2><p>Genre names are provisional. Each branch marks a historical tendency, not a hard border.</p></header>
      <BranchMap branches={branches} onSelect={select} />
    </section>
    <EditionAtlas edition={editionId} profiles={profiles} relationships={editionRelationships[editionId]} selectedId={selectedId} onSelect={select} />
    <EditionDossier profile={selected} />
    <section className="methodology"><span>04 / READING THE MAP</span><h2>CONTEXT,<br />NOT CANON</h2><p>This edition distinguishes documented lineage from editorial grouping. It does not claim one city, artist, or record invented a genre alone.</p><div>{sources.map((source) => <p key={source.title}><strong>{source.title}</strong><span>{source.publisher}</span></p>)}</div></section>
    <footer><div className="brand-mark">S/A</div><p>Continue through the connected electronic genealogy.</p><span>HISTORY IS CONTESTED<br />THE SIGNAL REMAINS OPEN</span></footer>
  </main>
}
