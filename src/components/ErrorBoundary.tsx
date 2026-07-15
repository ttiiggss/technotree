import { Component, type ErrorInfo, type ReactNode } from 'react'

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Signal Ancestry failed to render', error, info)
  }

  render() {
    if (this.state.failed)
      return (
        <main id="page-main" className="error-screen" tabIndex={-1}>
          <div className="brand-mark">S/A</div>
          <span>TRANSMISSION INTERRUPTED</span>
          <h1>THE SIGNAL<br />WILL RETURN</h1>
          <p>The archive encountered an unexpected rendering error.</p>
          <button onClick={() => window.location.assign('/')}>RESTART ARCHIVE</button>
        </main>
      )
    return this.props.children
  }
}
