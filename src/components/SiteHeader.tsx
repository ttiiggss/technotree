import { useState } from 'react'

export function SiteHeader({ edition, onNavigate, localLinks = [] }: { edition: string; onNavigate: (path: string) => void; localLinks?: { label: string; href: string }[] }) {
  const [open, setOpen] = useState(false)
  const go = (path: string) => {
    setOpen(false)
    onNavigate(path)
  }

  return <>
    <header className="masthead site-header">
      <button className="brand button-brand" onClick={() => go('/')}>
        <span className="brand-mark">S/A</span>
        <span>SIGNAL ANCESTRY<br /><small>{edition}</small></span>
      </button>

      <nav aria-label="Primary navigation">
        <button onClick={() => go('/')}>Global Atlas</button>
        <button onClick={() => go('/cities')}>Cities</button>
        <button onClick={() => go('/machines')}>Machines</button>
        <button onClick={() => go('/journey/tb303')}>Journeys</button>
        <button onClick={() => go('/detroit')}>Detroit</button>
        <button onClick={() => go('/chicago')}>Chicago</button>
        <button onClick={() => go('/trance')}>Trance</button>
        <button onClick={() => go('/methodology')}>Methodology</button>
      </nav>

      <button className="menu-toggle" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
        {open ? 'CLOSE' : 'MENU'}
      </button>
    </header>

    {open ? (
      <nav className="mobile-menu" aria-label="Mobile navigation">
        <button onClick={() => go('/')}>01 Global Atlas</button>
        <button onClick={() => go('/cities')}>02 Cities</button>
        <button onClick={() => go('/machines')}>02 Machines</button>
        <button onClick={() => go('/journey/tb303')}>03 Journeys</button>
        <button onClick={() => go('/detroit')}>04 Detroit</button>
        <button onClick={() => go('/chicago')}>05 Chicago</button>
        <button onClick={() => go('/trance')}>06 Trance</button>
        <button onClick={() => go('/methodology')}>07 Methodology</button>
      </nav>
    ) : null}

    {localLinks.length ? (
      <nav className="local-nav" aria-label="Page contents">
        <span>ON THIS PAGE</span>
        {localLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
      </nav>
    ) : null}
  </>
}

export function Breadcrumbs({ current, onNavigate }: { current: string; onNavigate: (path: string) => void }) {
  return <nav className="breadcrumbs" aria-label="Breadcrumb"><button onClick={() => onNavigate('/')}>GLOBAL ARCHIVE</button><span>/</span><strong>{current}</strong></nav>
}
