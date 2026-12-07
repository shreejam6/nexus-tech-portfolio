import { BellRing, CalendarCheck, ChartPie, Contact, House, Inbox, Kanban, Search, UsersRound } from 'lucide-react'

/**
 * ILLUSTRATIVE UI MOCKUP — not a screenshot of the live product.
 * All names and figures are sample data. Replace with real product
 * screenshots (public/images/products/...) when available.
 */
export function MockupLabel({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-md bg-amber-400/15 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-amber-300 uppercase ring-1 ring-amber-300/30 ring-inset ${className}`}>
      Illustrative mockup · sample data
    </span>
  )
}

const sideItems = [
  { key: 'leads', label: 'Leads', icon: Inbox },
  { key: 'customers', label: 'Customers', icon: Contact },
  { key: 'properties', label: 'Properties', icon: House },
  { key: 'pipeline', label: 'Pipeline', icon: Kanban },
  { key: 'followups', label: 'Follow-ups', icon: BellRing },
  { key: 'visits', label: 'Site visits', icon: CalendarCheck },
  { key: 'analytics', label: 'Analytics', icon: ChartPie },
  { key: 'team', label: 'Team', icon: UsersRound },
]

const titles = {
  pipeline: 'Sales pipeline', leads: 'Leads', properties: 'Properties', visits: 'Site visits',
  analytics: 'Analytics', followups: 'Follow-ups & activities', customers: 'Customers',
}

/* ---------- Screens ---------- */
const stageColors = ['bg-sky', 'bg-indigo-400', 'bg-amber-400', 'bg-violet-400', 'bg-emerald-400']
function Pipeline() {
  const cols = [
    { name: 'New', cards: [['Lead A', '3-bed · Block B'], ['Lead B', 'Villa · Phase 2']] },
    { name: 'Contacted', cards: [['Lead C', '2-bed · Block A'], ['Lead D', 'Office · Tower 1']] },
    { name: 'Site visit', cards: [['Lead E', 'Plot · East wing']] },
    { name: 'Negotiation', cards: [['Lead F', '3-bed · Block C']] },
    { name: 'Closed', cards: [['Lead G', 'Villa · Phase 1']] },
  ]
  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
      {cols.map((c, i) => (
        <div key={c.name} className={`rounded-md bg-white/[0.03] p-1.5 ${i > 2 ? 'hidden sm:block' : ''}`}>
          <div className="mb-1.5 flex items-center gap-1.5 px-0.5">
            <span className={`h-1.5 w-1.5 rounded-full ${stageColors[i]}`} />
            <span className="text-[10px] font-medium text-slate-300">{c.name}</span>
          </div>
          <div className="space-y-1.5">
            {c.cards.map(([n, p]) => (
              <div key={n} className="rounded border border-white/8 bg-ink-3/70 p-1.5">
                <div className="text-[10px] font-medium text-white">{n}</div>
                <div className="mt-0.5 text-[9px] text-slate-400">{p}</div>
                <div className="mt-1.5 h-0.5 w-2/3 rounded bg-white/10" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function Leads() {
  const rows = [
    ['Lead A', 'Website', 'New', 'bg-sky/20 text-sky'],
    ['Lead B', 'Campaign', 'Contacted', 'bg-indigo-400/20 text-indigo-300'],
    ['Lead C', 'Walk-in', 'Site visit', 'bg-amber-400/20 text-amber-300'],
    ['Lead D', 'Referral', 'Negotiation', 'bg-violet-400/20 text-violet-300'],
    ['Lead E', 'Website', 'Closed', 'bg-emerald-400/20 text-emerald-300'],
  ]
  return (
    <div className="overflow-hidden rounded-md border border-white/8">
      <div className="grid grid-cols-[1.2fr_1fr_1fr] bg-white/[0.04] px-2.5 py-1.5 text-[9px] font-semibold tracking-wide text-slate-400 uppercase">
        <span>Lead</span><span>Source</span><span>Status</span>
      </div>
      {rows.map(([n, s, st, cls]) => (
        <div key={n} className="grid grid-cols-[1.2fr_1fr_1fr] items-center border-t border-white/6 px-2.5 py-2 text-[10px]">
          <span className="flex items-center gap-1.5 text-white"><span className="h-4 w-4 rounded-full bg-white/10" />{n}</span>
          <span className="text-slate-400">{s}</span>
          <span><span className={`rounded px-1.5 py-0.5 text-[9px] ${cls}`}>{st}</span></span>
        </div>
      ))}
    </div>
  )
}

function Properties() {
  const items = [['Block A', 'Apartments', 'from-sky/40'], ['Phase 2', 'Villas', 'from-indigo-400/40'], ['Tower 1', 'Offices', 'from-violet-400/40'], ['East wing', 'Plots', 'from-emerald-400/40']]
  return (
    <div className="grid grid-cols-2 gap-2">
      {items.map(([n, t, g]) => (
        <div key={n} className="overflow-hidden rounded-md border border-white/8 bg-ink-3/60">
          <div className={`h-10 bg-gradient-to-br ${g} to-transparent sm:h-14`}>
            <svg viewBox="0 0 100 40" className="h-full w-full" preserveAspectRatio="none">
              <path d="M10 40V18h14v22M30 40V8h18v32M54 40V22h12v18M72 40V14h16v26" fill="rgb(255 255 255 / 0.12)" />
            </svg>
          </div>
          <div className="p-1.5">
            <div className="text-[10px] font-medium text-white">{n}</div>
            <div className="text-[9px] text-slate-400">{t}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

function Visits() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  const slots = [[0, 1, 'Lead C'], [1, 0, 'Lead A'], [2, 2, 'Lead F'], [3, 1, 'Lead B'], [4, 0, 'Lead E']]
  return (
    <div>
      <div className="grid grid-cols-5 gap-1.5">
        {days.map((d, di) => (
          <div key={d} className="rounded-md bg-white/[0.03] p-1.5">
            <div className="mb-1.5 text-center text-[9px] font-medium text-slate-400">{d}</div>
            {[0, 1, 2].map((s) => {
              const hit = slots.find(([x, y]) => x === di && y === s)
              return (
                <div key={s} className={`mb-1 h-6 rounded px-1 text-[8px] leading-6 ${hit ? 'bg-brand/30 text-sky ring-1 ring-brand/40 ring-inset' : 'bg-white/[0.03]'}`}>
                  {hit ? hit[2] : ''}
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

function Analytics() {
  const bars = [38, 52, 44, 66, 58, 74, 62, 80]
  return (
    <div className="grid gap-2 sm:grid-cols-[1.4fr_1fr]">
      <div className="rounded-md border border-white/8 bg-white/[0.02] p-2">
        <div className="mb-2 text-[9px] font-medium text-slate-400">Leads by week</div>
        <div className="flex h-20 items-end gap-1.5 sm:h-24">
          {bars.map((h, i) => (
            <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-brand/60 to-sky/80" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
      <div className="rounded-md border border-white/8 bg-white/[0.02] p-2">
        <div className="mb-2 text-[9px] font-medium text-slate-400">By source</div>
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 36 36" className="h-16 w-16 -rotate-90">
            <circle cx="18" cy="18" r="14" fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="6" />
            <circle cx="18" cy="18" r="14" fill="none" stroke="#1556DB" strokeWidth="6" strokeDasharray="40 88" />
            <circle cx="18" cy="18" r="14" fill="none" stroke="#3983FF" strokeWidth="6" strokeDasharray="24 88" strokeDashoffset="-40" />
            <circle cx="18" cy="18" r="14" fill="none" stroke="#8BD64A" strokeWidth="6" strokeDasharray="14 88" strokeDashoffset="-64" />
          </svg>
          <div className="space-y-1 text-[9px] text-slate-400">
            <div className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-brand" />Website</div>
            <div className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-sky" />Campaigns</div>
            <div className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-violet-400" />Referral</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Followups() {
  const items = [['Call', 'Lead B', 'Today'], ['Share brochure', 'Lead D', 'Today'], ['Site visit', 'Lead C', 'Tomorrow'], ['Meeting', 'Lead F', 'This week']]
  return (
    <div className="space-y-1.5">
      {items.map(([a, l, w], i) => (
        <div key={a + l} className="flex items-center gap-2 rounded-md border border-white/8 bg-white/[0.02] px-2 py-1.5">
          <span className={`h-3 w-3 rounded border ${i === 0 ? 'border-brand bg-brand' : 'border-white/25'}`} />
          <span className="flex-1 text-[10px] text-white">{a} <span className="text-slate-400">· {l}</span></span>
          <span className="rounded bg-white/6 px-1.5 py-0.5 text-[9px] text-slate-300">{w}</span>
        </div>
      ))}
    </div>
  )
}

function Customers() {
  return (
    <div className="grid gap-2 sm:grid-cols-[1fr_1.3fr]">
      <div className="rounded-md border border-white/8 bg-white/[0.02] p-2.5">
        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-sky to-brand" />
        <div className="mt-2 text-[11px] font-medium text-white">Customer A</div>
        <div className="text-[9px] text-slate-400">Interested in 3-bed · Block B</div>
        <div className="mt-2 flex gap-1">
          <span className="rounded bg-brand/25 px-1.5 py-0.5 text-[8px] text-sky">Buyer</span>
          <span className="rounded bg-white/8 px-1.5 py-0.5 text-[8px] text-slate-300">Site visited</span>
        </div>
      </div>
      <div className="space-y-1.5 rounded-md border border-white/8 bg-white/[0.02] p-2">
        <div className="text-[9px] font-medium text-slate-400">Activity</div>
        {['Enquiry received', 'Call logged', 'Site visit completed', 'Follow-up planned'].map((t, i) => (
          <div key={t} className="flex items-center gap-2 text-[9px] text-slate-300">
            <span className={`h-1.5 w-1.5 rounded-full ${i === 3 ? 'bg-sky' : 'bg-white/30'}`} />{t}
          </div>
        ))}
      </div>
    </div>
  )
}

const screens = { pipeline: Pipeline, leads: Leads, properties: Properties, visits: Visits, analytics: Analytics, followups: Followups, customers: Customers }

export default function CRMMockup({ screen = 'pipeline', compact = false, className = '' }) {
  const Screen = screens[screen] ?? Pipeline
  return (
    <figure className={`overflow-hidden rounded-xl border border-white/10 bg-ink-2 shadow-2xl shadow-black/40 ${className}`}>
      <div className="flex items-center gap-3 border-b border-white/8 bg-ink/60 px-3 py-2">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-white/15" /><span className="h-2 w-2 rounded-full bg-white/15" /><span className="h-2 w-2 rounded-full bg-white/15" />
        </div>
        <span className="font-display text-[11px] font-bold tracking-wider text-white">NEXCRM</span>
        <MockupLabel className="ml-auto" />
      </div>
      <div className="flex">
        {!compact && (
          <div className="hidden w-32 shrink-0 border-r border-white/8 bg-ink/40 p-2 md:block" aria-hidden="true">
            {sideItems.map(({ key, label, icon: I }) => (
              <div key={key} className={`mb-0.5 flex items-center gap-2 rounded px-2 py-1.5 text-[10px] ${key === screen ? 'bg-brand/20 text-white' : 'text-slate-400'}`}>
                <I className="h-3 w-3" />{label}
              </div>
            ))}
          </div>
        )}
        <div className="min-w-0 flex-1 p-3" aria-hidden="true">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="font-display text-xs font-semibold text-white">{titles[screen]}</span>
            <span className="flex items-center gap-1.5 rounded-md border border-white/8 bg-white/[0.03] px-2 py-1 text-[9px] text-slate-500">
              <Search className="h-2.5 w-2.5" />Search
            </span>
          </div>
          <Screen />
        </div>
      </div>
      <figcaption className="sr-only">Illustrative mockup of the NEXCRM {titles[screen]} screen using sample data. Not a screenshot of the live product.</figcaption>
    </figure>
  )
}
