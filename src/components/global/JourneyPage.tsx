import { Breadcrumbs, SiteHeader } from '../SiteHeader'
import { AcidJourney } from './AcidJourney'

export function JourneyPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <main id="page-main" tabIndex={-1}>
      <SiteHeader edition="GUIDED JOURNEYS" onNavigate={onNavigate} localLinks={[{ label: '303 Migration', href: '#tb303-journey' }, { label: 'Controls', href: '#tb303-journey' }]} />
      <Breadcrumbs current="JOURNEYS / TB-303" onNavigate={onNavigate} />
      <section className="journey-hero"><span>JOURNEY 001 · 1981—NOW</span><h1>FOLLOW THE<br /><em>ACID LINE</em></h1><p>One machine, six migrations, and no single owner. Hear an original pattern while tracing acid’s movement between cities and scenes.</p><a href="#tb303-journey">BEGIN JOURNEY ↓</a></section>
      <AcidJourney full onNavigate={onNavigate} />
    </main>
  )
}
