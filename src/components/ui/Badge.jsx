const tones = {
  blue: 'bg-brand/15 text-sky ring-sky/25',
  slate: 'bg-white/[0.06] text-slate-300 ring-white/12',
  amber: 'bg-amber-400/10 text-amber-300 ring-amber-300/25',
  green: 'bg-emerald-400/10 text-emerald-300 ring-emerald-300/25',
  dark: 'bg-white/8 text-slate-200 ring-white/15',
}

export default function Badge({ tone = 'slate', className = '', children }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${tones[tone]} ${className}`}>
      {children}
    </span>
  )
}

/** Honest label for portfolio entries. */
export function ProjectTypeBadge({ type, className = '' }) {
  const map = {
    client: { tone: 'green', label: 'Client project' },
    internal: { tone: 'blue', label: 'Internal product' },
    concept: { tone: 'amber', label: 'Concept demonstration' },
  }
  const { tone, label } = map[type] ?? map.concept
  return (
    <Badge tone={tone} className={className}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {label}
    </Badge>
  )
}
