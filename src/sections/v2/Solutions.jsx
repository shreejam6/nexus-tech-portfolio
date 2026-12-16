import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Asterisk } from 'lucide-react'
import Icon from '../../components/icons/Icon'
import Reveal from '../../components/ui/Reveal'
import { Hl, PillButton, SectionIntro } from '../../components/v2/Kit'
import { industries } from '../../data/industries'
import { projects } from '../../data/projects'

/** A real project screen per industry, where we have one. */
const shotFor = {
  'real-estate': 'nexcrm-real-estate-crm',
  education: 'yes-academy-tl-dashboard',
  business: 'oam-billing-software',
  ecommerce: 'house-of-mandala-art-website',
}

function Visual({ industry }) {
  const project = projects.find((p) => p.slug === shotFor[industry.slug])
  if (project?.video?.poster) {
    return (
      <figure className="overflow-hidden rounded-2xl border border-white/10 bg-ink">
        <img src={project.video.poster} alt={`${project.title}: screen from the project`} className="aspect-video w-full object-cover" loading="lazy" />
        <figcaption className="border-t border-white/10 px-5 py-3 text-[13px] text-slate-400">
          From our work: <span className="font-semibold text-white">{project.title}</span>
        </figcaption>
      </figure>
    )
  }
  return (
    <div className="flex h-full flex-col justify-center rounded-2xl border border-white/10 bg-ink p-7">
      <p className="font-display text-sm font-bold tracking-[0.14em] text-aqua uppercase">What we build</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {industry.features.map((f) => (
          <li key={f} className="rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-sm text-slate-200">{f}</li>
        ))}
      </ul>
    </div>
  )
}

const fromHash = (frag) => {
  const slug = String(frag || '').replace(/^#?solution-/, '')
  return industries.some((i) => i.slug === slug) ? slug : null
}

/** Industries as tabs: pick one to see what we build for it. */
export default function Solutions() {
  const [active, setActive] = useState(() => (typeof window !== 'undefined' && fromHash(window.location.hash)) || industries[0].slug)
  const industry = industries.find((i) => i.slug === active)

  // Links such as /#solution-education open the matching tab.
  useEffect(() => {
    const onAnchor = (e) => {
      const slug = fromHash(e.detail)
      if (slug) setActive(slug)
    }
    window.addEventListener('nexus:anchor', onAnchor)
    return () => window.removeEventListener('nexus:anchor', onAnchor)
  }, [])

  return (
    <section id="solutions" className="relative py-16 sm:py-20 lg:py-28">
      {industries.map((i) => <span key={i.slug} id={`solution-${i.slug}`} className="absolute top-0 scroll-mt-24" aria-hidden="true" />)}
      <div className="container-x">
        <SectionIntro center eyebrow="Our Solutions" title={<>Technology built for <Hl>your industry</Hl></>} />

        <Reveal className="mt-12 border-b border-white/10">
          <div role="tablist" aria-label="Industries" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:justify-between sm:px-0">
            {industries.map((i) => {
              const on = i.slug === active
              return (
                <button
                  key={i.slug}
                  role="tab"
                  type="button"
                  aria-selected={on}
                  aria-controls="solution-panel"
                  onClick={() => setActive(i.slug)}
                  className="relative flex min-w-[8.5rem] flex-1 flex-col items-center gap-3 px-3 pb-5 text-center"
                >
                  <span className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300 ${on ? 'bg-gradient-to-br from-aqua to-mint text-ink' : 'bg-white/[0.06] text-slate-300'}`}>
                    <Icon name={i.icon} className="h-5 w-5" />
                  </span>
                  <span className={`font-display text-[15px] font-bold transition-colors ${on ? 'text-white' : 'text-slate-400'}`}>{i.title}</span>
                  {on && <motion.span layoutId="solution-tab" className="absolute inset-x-3 -bottom-px h-[3px] rounded-full bg-gradient-to-r from-aqua to-mint" />}
                </button>
              )
            })}
          </div>
        </Reveal>

        <div id="solution-panel" role="tabpanel" className="mt-10 rounded-3xl border border-white/10 bg-ink-2 p-6 sm:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={industry.slug}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-center"
            >
              <div>
                <p className="text-[15px] leading-relaxed text-slate-300">{industry.short}</p>
                <ul className="mt-6 divide-y divide-white/8">
                  {industry.solutions.map((s) => (
                    <li key={s.title} className="py-5 first:pt-0">
                      <p className="flex items-center gap-2 font-display text-lg font-bold text-white">
                        <Asterisk className="h-4 w-4 text-leaf" strokeWidth={3} aria-hidden="true" />{s.title}
                      </p>
                      <p className="mt-2 pl-6 text-[15px] leading-relaxed text-slate-400">{s.text}</p>
                    </li>
                  ))}
                </ul>
                <PillButton to={`/?industry=${encodeURIComponent(industry.title)}#contact`} className="mt-6">
                  Discuss a {industry.title} project
                </PillButton>
              </div>
              <Visual industry={industry} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
