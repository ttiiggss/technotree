import { lazy, Suspense, useEffect, useState } from 'react'
import { parseRoute, type Route } from './lib/router'
import './App.css'

const GlobalAtlas = lazy(() =>
  import('./components/global/GlobalAtlas').then((module) => ({ default: module.GlobalAtlas })),
)
const MachineArchive = lazy(() =>
  import('./components/machines/MachineArchive').then((module) => ({ default: module.MachineArchive })),
)
const JourneyPage = lazy(() =>
  import('./components/global/JourneyPage').then((module) => ({ default: module.JourneyPage })),
)
const MethodologyPage = lazy(() =>
  import('./components/MethodologyPage').then((module) => ({ default: module.MethodologyPage })),
)
const ExpansionEdition = lazy(() =>
  import('./components/expansions/ExpansionEdition').then((module) => ({ default: module.ExpansionEdition })),
)
const DetroitEdition = lazy(() => import('./components/DetroitEdition'))
const CityArchive = lazy(() => import('./components/cities/CityArchive').then((module) => ({ default: module.CityArchive })))

export default function App() {
  const [route, setRoute] = useState<Route>(() => parseRoute(location.pathname))

  useEffect(() => {
    const pop = () => setRoute(parseRoute(location.pathname))

    addEventListener('popstate', pop)
    return () => removeEventListener('popstate', pop)
  }, [])

  useEffect(() => {
    const title =
      route.page === 'global'
        ? 'Global Atlas'
        : route.page === 'machines'
          ? 'Machine Archive'
          : route.page === 'journey'
            ? 'Guided Journeys'
            : route.page === 'methodology'
              ? 'Methodology'
              : route.page === 'detroit'
                ? 'Detroit Edition'
                : route.page === 'trance'
                  ? 'Trance Edition'
                  : route.page === 'chicago'
                    ? 'Chicago Edition'
                    : '404'

    document.title = `${title} — Signal Ancestry`
    const main = document.getElementById('page-main')
    if (main) main.focus()
  }, [route])

  const navigate = (path: string, scroll = true) => {
    history.pushState({}, '', path)
    setRoute(parseRoute(path))
    if (scroll) scrollTo({ top: 0, behavior: 'auto' })
  }

  let content

  if (route.page === 'global') {
    content = <GlobalAtlas initialId={route.nodeId} onNavigate={navigate} />
  } else if (route.page === 'machines') {
    content = <MachineArchive initialId={route.nodeId} onNavigate={navigate} />
  } else if (route.page === 'journey') {
    content = <JourneyPage onNavigate={navigate} />
  } else if (route.page === 'methodology') {
    content = <MethodologyPage onNavigate={navigate} />
  } else if (route.page === 'cities') {
    content = <CityArchive initialId={route.nodeId} onNavigate={navigate} />
  } else if (route.page === 'detroit') {
    content = <DetroitEdition initialId={route.nodeId} onNavigate={navigate} />
  } else if (route.page === 'trance' || route.page === 'chicago') {
    content = <ExpansionLoader edition={route.page} initialId={route.nodeId} onNavigate={navigate} />
  } else {
    content = (
      <main id="page-main" className="error-screen" tabIndex={-1}>
        <span>404 · UNKNOWN FREQUENCY</span>
        <h1>NO SIGNAL</h1>
        <button onClick={() => navigate('/')}>RETURN</button>
      </main>
    )
  }

  return (
    <>
      <a className="skip-link" href="#page-main">SKIP TO CONTENT</a>
      <Suspense fallback={<main id="page-main" className="route-loader"><span>ESTABLISHING SIGNAL</span></main>}>{content}</Suspense>
    </>
  )
}

function ExpansionLoader({ edition, initialId, onNavigate }: { edition: 'trance' | 'chicago'; initialId?: string; onNavigate: (path: string) => void }) {
  const [data, setData] = useState<typeof import('./data/expansions') | null>(null)

  useEffect(() => {
    import('./data/expansions').then(setData)
  }, [])

  if (!data) return <main id="page-main" className="route-loader">LOADING EDITION</main>

  return edition === 'trance'
    ? <ExpansionEdition edition="ED. 003 / TRANCE" initialId={initialId} title="THE LONG" outline="DISSOLVE" intro="A European and global mutation across techno, acid, ambient, and rave." branches={data.tranceBranches} sources={data.expansionSources} onNavigate={onNavigate} />
    : <ExpansionEdition edition="ED. 004 / CHICAGO" initialId={initialId} title="THE HOUSE" outline="THAT JACK BUILT" intro="Before house was a genre, it was a room, a community, and a way of hearing records." branches={data.chicagoBranches} sources={data.expansionSources} onNavigate={onNavigate} />
}
