import { globalSources } from '../data/global'
import { Breadcrumbs, SiteHeader } from './SiteHeader'

export function MethodologyPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <main id="page-main" tabIndex={-1}>
      <SiteHeader edition="EDITORIAL METHOD" onNavigate={onNavigate} />
      <Breadcrumbs current="METHODOLOGY" onNavigate={onNavigate} />

      <section className="method-hero">
        <span>DATASET v0.5 · JULY 2026</span>
        <h1>THE MAP<br /><em>IS AN ARGUMENT</em></h1>
        <p>Signal Ancestry is an editorial genealogy. Connections remain contestable and genres remain porous.</p>
      </section>

      <section className="principles" id="principles">
        <article>
          <b>01</b>
          <h2>DOCUMENTED</h2>
          <p>Solid paths are supported by a source.</p>
        </article>
        <article>
          <b>02</b>
          <h2>EDITORIAL</h2>
          <p>Dashed paths represent interpretation.</p>
        </article>
        <article>
          <b>03</b>
          <h2>PROVISIONAL</h2>
          <p>Genres are navigation aids, not laws.</p>
        </article>
      </section>

      <section className="source-register" id="sources">
        <h2>READ FURTHER</h2>
        {globalSources.map((source) => (
          <a key={source.id} href={source.url}>
            <strong>{source.title}</strong>
            <small>{source.publisher}</small>
          </a>
        ))}
      </section>

      <section className="changelog" id="changelog">
        <h2>THE SIGNAL CAN BE CORRECTED</h2>
        <p>Dataset v0.5 added unified machine and scene entities. Corrections should cite credible sources or artist testimony.</p>
      </section>
    </main>
  )
}
