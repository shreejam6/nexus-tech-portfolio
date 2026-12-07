import { useCallback, useState } from 'react'
import { Briefcase } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import ApplicationForm from '../components/ApplicationForm'
import Button from '../components/Button'
import Section from '../components/ui/Section'
import Reveal from '../components/ui/Reveal'
import Modal from '../components/ui/Modal'
import Glow from '../components/ui/Glow'
import Icon from '../components/icons/Icon'
import { culture, openings, workReasons } from '../data/careers'
import { Stagger, StaggerItem } from '../components/fx/Motion'
import { iconTile, label, panel, panelHover } from '../components/ui/styles'

export default function Careers() {
  const [applying, setApplying] = useState(false)
  const close = useCallback(() => setApplying(false), [])

  return (
    <Section id="careers">
      <Glow className="top-10 -left-64" />
      <SectionHeading
        align="center"
        eyebrow="09 · Careers"
        title="Build what's next, with us."
        description="We're building a team of curious, thoughtful people who enjoy solving real problems with technology."
      />

      {/* Opportunities */}
      <Reveal id="openings" className={`relative mt-14 overflow-hidden p-7 sm:p-9 ${panel}`}>
        <div className="pointer-events-none absolute -top-32 -left-20 h-72 w-72 rounded-full bg-brand/25 blur-3xl" aria-hidden="true" />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-5">
            <span className={iconTile}><Briefcase className="h-5 w-5" aria-hidden="true" /></span>
            <div>
              <h3 className="font-display text-xl font-bold text-white">Current opportunities</h3>
              {openings.length ? (
                <ul className="mt-3 divide-y divide-white/8">
                  {openings.map((o) => (
                    <li key={o.slug} className="flex items-center justify-between gap-4 py-3">
                      <span><span className="block font-semibold text-white">{o.title}</span><span className="text-sm text-slate-400">{o.type} · {o.location}</span></span>
                      <Button size="sm" variant="outline" onClick={() => setApplying(true)}>Apply</Button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 max-w-xl leading-relaxed text-slate-300">
                  No open positions right now — but we're always happy to hear from talented people. Send a general application and we'll keep it on file.
                </p>
              )}
            </div>
          </div>
          <Button className="shrink-0" size="lg" onClick={() => setApplying(true)} arrow aria-haspopup="dialog">Send a general application</Button>
        </div>
      </Reveal>

      <Stagger className="mt-5 grid gap-5 lg:grid-cols-2">
        <StaggerItem className={`p-8 sm:p-9 ${panel}`}>
          <h3 className={label}>Why work with us</h3>
          <ul className="mt-6 space-y-6">
            {workReasons.map((r) => (
              <li key={r.title} className="group flex gap-4">
                <span className={iconTile}><Icon name={r.icon} className="h-5 w-5" /></span>
                <div>
                  <p className="font-display font-bold text-white">{r.title}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-slate-300">{r.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </StaggerItem>
        <StaggerItem className={`p-8 sm:p-9 ${panel}`}>
          <h3 className={label}>Company culture</h3>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {culture.map((c) => (
              <li key={c.title} className={`rounded-xl border border-white/[0.06] bg-white/[0.025] p-5 ${panelHover}`}>
                <p className="font-display font-bold text-white">{c.title}</p>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-slate-400">{c.text}</p>
              </li>
            ))}
          </ul>
        </StaggerItem>
      </Stagger>

      <Modal open={applying} onClose={close} title="Apply to Nexus Tech" label="Careers">
        <ApplicationForm />
      </Modal>
    </Section>
  )
}
