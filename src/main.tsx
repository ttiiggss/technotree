import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './data/validate'
import App from './App.tsx'
import { ErrorBoundary } from './components/ErrorBoundary.tsx'

const isPhone = window.matchMedia('(max-width: 767px)').matches

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isPhone ? <main className="phone-lockout"><span>ERROR 69</span><h1>YOU ARE<br />A NOOB</h1><p>This archive requires a larger terminal.</p><small>Return on desktop or use a tablet in landscape orientation.</small></main> : <ErrorBoundary><App /></ErrorBoundary>}
  </StrictMode>,
)
