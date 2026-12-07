import { useId } from 'react'
import { ChevronDown } from 'lucide-react'

const inputCls =
  'block w-full rounded-lg border bg-white/[0.04] px-3.5 py-3 text-[15px] text-white transition-colors placeholder:text-slate-500 focus:outline-none focus:ring-4 [&>option]:bg-ink-2 [&>option]:text-white'

/** Labelled, accessible field with inline error support. */
export default function FormField({ label, name, as = 'input', required, optional, error, hint, options, className = '', ...props }) {
  const id = useId()
  const errId = `${id}-err`
  const hintId = `${id}-hint`
  const state = error ? 'border-red-400/70 focus:border-red-400 focus:ring-red-500/20' : 'border-white/10 hover:border-white/20 focus:border-sky focus:ring-brand/25'
  const describedBy = [error && errId, hint && hintId].filter(Boolean).join(' ') || undefined
  const common = {
    id, name, 'aria-invalid': Boolean(error) || undefined, 'aria-describedby': describedBy, 'aria-required': required || undefined,
    className: `${inputCls} ${state}`, ...props,
  }

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-sm font-medium text-slate-200">
        <span>{label}{required && <span className="text-sky" aria-hidden="true"> *</span>}</span>
        {optional && <span className="text-xs font-normal text-slate-500">Optional</span>}
      </label>
      {as === 'select' ? (
        <div className="relative">
          <select {...common} className={`${common.className} appearance-none pr-10`}>
            <option value="">Select an option</option>
            {options.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
          <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        </div>
      ) : as === 'textarea' ? (
        <textarea rows={5} {...common} />
      ) : (
        <input {...common} />
      )}
      {hint && !error && <p id={hintId} className="mt-1.5 text-xs text-slate-500">{hint}</p>}
      {error && <p id={errId} className="mt-1.5 text-xs font-medium text-red-400">{error}</p>}
    </div>
  )
}
