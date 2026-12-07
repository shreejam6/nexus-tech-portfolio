import { Component } from 'react'

export default class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    // Hook up an error-reporting service here (e.g. Sentry) when available.
    console.error(error, info)
  }

  render() {
    if (!this.state.error) return this.props.children
    return (
      <div role="alert" className="container-x flex min-h-[60vh] flex-col items-start justify-center pt-32 pb-20">
        <p className="eyebrow text-sky">Something went wrong</p>
        <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">This page could not be displayed.</h1>
        <p className="mt-4 max-w-lg text-slate-400">
          Please refresh the page. If the problem continues, you can return to the homepage.
        </p>
        <div className="mt-8 flex gap-3">
          <button type="button" onClick={() => window.location.reload()} className="h-11 rounded-lg bg-brand px-5 font-display font-semibold text-white hover:bg-brand-700">
            Refresh page
          </button>
          <a href="/" className="inline-flex h-11 items-center rounded-lg border border-white/15 px-5 font-display font-semibold text-white hover:bg-white/10">
            Go to homepage
          </a>
        </div>
      </div>
    )
  }
}
