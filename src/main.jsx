import { Component, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { LIBRARY_KEY, ACTIVE_KEY } from './lib/storage.js'
import './index.css'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  render() {
    if (!this.state.error) return this.props.children
    return (
      <div className="mx-auto max-w-lg px-6 py-16">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-flow">Study Flow</p>
        <h1 className="mt-3 font-serif text-4xl tracking-tight">Something in this set failed to render.</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">{this.state.error.message || 'Unknown error'}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <button type="button" onClick={() => this.setState({ error: null })} className="rounded-full bg-flow px-4 py-2 text-sm font-semibold text-white">
            Try again
          </button>
          <button
            type="button"
            onClick={() => {
              localStorage.removeItem(LIBRARY_KEY)
              localStorage.removeItem(ACTIVE_KEY)
              window.location.reload()
            }}
            className="rounded-full bg-white px-4 py-2 text-sm font-semibold ring-1 ring-slate-200"
          >
            Clear saved sets
          </button>
        </div>
      </div>
    )
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)
