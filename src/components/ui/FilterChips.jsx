import { useId } from 'react'
import { motion } from 'framer-motion'

/** Horizontally scrollable filter chips (scrolls on mobile, wraps on desktop). The active pill slides between chips. */
export default function FilterChips({ options, value, onChange, counts, label }) {
  const pillId = useId()
  return (
    <div className="no-scrollbar -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0" role="group" aria-label={label}>
      <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
        {options.map((o) => {
          const on = value === o
          return (
            <button
              key={o}
              type="button"
              onClick={() => onChange(o)}
              aria-pressed={on}
              className={`relative isolate inline-flex h-9 items-center gap-2 rounded-full border px-4 text-sm font-medium whitespace-nowrap transition-colors duration-300 ${on ? 'border-transparent text-ink' : 'border-edge text-slate-300 hover:border-sky/50 hover:text-white'}`}
            >
              {on && <motion.span layoutId={pillId} transition={{ type: 'spring', stiffness: 380, damping: 34 }} className="absolute inset-0 -z-10 rounded-full bg-mist" aria-hidden="true" />}
              {o}
              {counts && <span className="text-xs text-slate-500">{counts[o] ?? 0}</span>}
            </button>
          )
        })}
      </div>
    </div>
  )
}
