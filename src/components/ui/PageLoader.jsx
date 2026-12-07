export default function PageLoader() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-ink" role="status" aria-live="polite">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-white/15 border-t-sky" aria-hidden="true" />
      <span className="sr-only">Loading page…</span>
    </div>
  )
}
