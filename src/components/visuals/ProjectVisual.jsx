
/**
 * Illustrative previews for portfolio entries. Replace with real
 * screenshots (e.g. <img src="/images/projects/slug.webp" loading="lazy" />)
 * once available.
 */
function Frame({ title, children }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-lg border border-white/10 bg-ink-2">
      <div className="flex items-center gap-2 border-b border-white/8 px-2.5 py-1.5">
        <span className="flex gap-1"><i className="h-1.5 w-1.5 rounded-full bg-white/15" /><i className="h-1.5 w-1.5 rounded-full bg-white/15" /><i className="h-1.5 w-1.5 rounded-full bg-white/15" /></span>
        <span className="text-[9px] font-medium text-slate-400">{title}</span>
      </div>
      <div className="flex-1 p-3">{children}</div>
    </div>
  )
}

function Website() {
  return (
    <Frame title="nexustech · home">
      <div className="h-full rounded bg-ink p-3">
        <div className="mb-4 flex items-center justify-between"><span className="h-2 w-10 rounded bg-white/30" /><span className="flex gap-1.5">{[1, 2, 3, 4].map((i) => <i key={i} className="h-1 w-5 rounded bg-white/15" />)}</span></div>
        <div className="h-3 w-3/4 rounded bg-white/70" />
        <div className="mt-1.5 h-3 w-1/2 rounded bg-sky/70" />
        <div className="mt-3 h-1.5 w-2/3 rounded bg-white/15" />
        <div className="mt-4 flex gap-1.5"><span className="h-4 w-14 rounded bg-brand" /><span className="h-4 w-14 rounded border border-white/20" /></div>
        <div className="mt-5 grid grid-cols-3 gap-1.5">{[1, 2, 3].map((i) => <div key={i} className="h-8 rounded border border-white/10 bg-white/[0.03]" />)}</div>
      </div>
    </Frame>
  )
}

function Automation() {
  const steps = ['Request received', 'Auto-assign', 'Approval', 'Document generated', 'Notify team']
  return (
    <Frame title="workflow · operations">
      <div className="flex h-full flex-col justify-center gap-1.5">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <span className={`flex h-5 w-5 items-center justify-center rounded-md text-[8px] font-bold ${i < 3 ? 'bg-brand text-white' : 'bg-white/8 text-slate-400'}`}>{i + 1}</span>
            <span className="flex-1 rounded border border-white/8 bg-white/[0.03] px-2 py-1 text-[9px] text-slate-300">{s}</span>
          </div>
        ))}
      </div>
    </Frame>
  )
}

function Analytics() {
  const pts = '0,30 14,26 28,28 42,18 56,20 70,10 84,12 100,4'
  return (
    <Frame title="dashboard · retail">
      <div className="grid h-full grid-rows-[auto_1fr] gap-2">
        <div className="grid grid-cols-3 gap-1.5">{['Sales', 'Orders', 'Stock'].map((k) => <div key={k} className="rounded border border-white/8 bg-white/[0.03] p-1.5"><div className="text-[8px] text-slate-400">{k}</div><div className="mt-1 h-2 w-8 rounded bg-white/40" /></div>)}</div>
        <div className="rounded border border-white/8 bg-white/[0.02] p-2">
          <svg viewBox="0 0 100 34" className="h-full w-full" preserveAspectRatio="none">
            <polyline points={pts} fill="none" stroke="#3983FF" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
            <polyline points={`${pts} 100,34 0,34`} fill="rgb(21 86 219 / 0.18)" stroke="none" />
          </svg>
        </div>
      </div>
    </Frame>
  )
}

function Education() {
  const cols = [['Enquiry', 3], ['Counselling', 2], ['Enrolled', 1]]
  return (
    <Frame title="admissions · pipeline">
      <div className="grid h-full grid-cols-3 gap-1.5">
        {cols.map(([c, n]) => (
          <div key={c} className="rounded bg-white/[0.03] p-1.5">
            <div className="mb-1.5 text-[9px] text-slate-400">{c}</div>
            {Array.from({ length: n }).map((_, i) => <div key={i} className="mb-1 rounded border border-white/8 bg-ink-3/70 p-1.5"><div className="h-1.5 w-3/4 rounded bg-white/40" /><div className="mt-1 h-1 w-1/2 rounded bg-white/15" /></div>)}
          </div>
        ))}
      </div>
    </Frame>
  )
}

function Crm() {
  const cols = [['New', 2, 'bg-sky'], ['Site visit', 2, 'bg-amber-400'], ['Negotiation', 1, 'bg-violet-400'], ['Closed', 1, 'bg-emerald-400']]
  return (
    <Frame title="nexcrm · sales pipeline">
      <div className="grid h-full grid-cols-4 gap-1.5">
        {cols.map(([c, n, dot]) => (
          <div key={c} className="rounded bg-white/[0.03] p-1.5">
            <div className="mb-1.5 flex items-center gap-1 text-[8px] whitespace-nowrap text-slate-400"><i className={`h-1 w-1 rounded-full ${dot}`} />{c}</div>
            {Array.from({ length: n }).map((_, i) => <div key={i} className="mb-1 rounded border border-white/8 bg-ink-3/70 p-1.5"><div className="h-1.5 w-3/4 rounded bg-white/40" /><div className="mt-1 h-1 w-1/2 rounded bg-white/15" /></div>)}
          </div>
        ))}
      </div>
    </Frame>
  )
}

function Mvp() {
  return (
    <div className="flex h-full items-center justify-center gap-3">
      {[0, 1].map((k) => (
        <div key={k} className={`h-[92%] w-[38%] rounded-xl border border-white/12 bg-ink-2 p-2 ${k ? 'translate-y-3' : ''}`}>
          <div className="mx-auto mb-2 h-1 w-6 rounded bg-white/20" />
          <div className="h-2 w-2/3 rounded bg-white/50" />
          <div className="mt-2 space-y-1.5">{[1, 2, 3].map((i) => <div key={i} className="h-5 rounded border border-white/8 bg-white/[0.03]" />)}</div>
          <div className="mt-2 h-4 rounded bg-brand" />
        </div>
      ))}
    </div>
  )
}

const map = { crm: Crm, website: Website, automation: Automation, analytics: Analytics, education: Education, mvp: Mvp }

function Preview({ visual }) {
  const C = map[visual] ?? Website
  return <C />
}

export default function ProjectVisual({ visual, className = '' }) {
  return (
    <div className={`relative overflow-hidden bg-ink ${className}`} aria-hidden="true">
      <div className="bg-grid-dark absolute inset-0 opacity-60" />
      <div className="absolute -bottom-1/3 left-1/2 h-2/3 w-2/3 -translate-x-1/2 rounded-full bg-brand/30 blur-3xl" />
      <div className="relative h-full p-5">
        <Preview visual={visual} />
      </div>
    </div>
  )
}
