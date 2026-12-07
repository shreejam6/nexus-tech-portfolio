import { Check } from 'lucide-react'

export default function CheckList({ items, tone = 'dark', className = '', columns = 1 }) {
  return (
    <ul className={`grid gap-3 ${columns === 2 ? 'sm:grid-cols-2' : ''} ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${tone === 'dark' ? 'bg-sky/15 text-sky' : 'bg-brand/10 text-brand'}`}>
            <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
          </span>
          <span className={tone === 'dark' ? 'text-slate-300' : 'text-slate-700'}>{item}</span>
        </li>
      ))}
    </ul>
  )
}
