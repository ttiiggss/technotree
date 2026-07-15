import type { EditionProfile } from '../../data/editionArchive'
import { CitationList, CitationMarker } from '../CitationList'

export function EditionDossier({ profile }: { profile: EditionProfile }) {
  return <section className="edition-dossier" id="edition-profile" aria-live="polite" style={{ '--profile-color': profile.color } as React.CSSProperties}>
    <div><span>ACTIVE SIGNAL · {profile.year} · {profile.edition}</span><h2>{profile.name}</h2><dl><div><dt>ORIGIN</dt><dd>{profile.city}</dd></div><div><dt>BRANCH</dt><dd>{profile.branchName}</dd></div></dl><p>{profile.summary}<CitationMarker number={1} /></p><CitationList ids={[profile.edition === 'chicago' ? 'chicago-general' : 'trance-general']} /></div>
    <aside><span>ESSENTIAL TRANSMISSIONS</span>{profile.transmissions.map((item, index) => <p key={item}><b>0{index + 1}</b>{item}</p>)}<span>ASSOCIATED LABELS</span><small>{profile.labels.join(' / ')}</small></aside>
  </section>
}
