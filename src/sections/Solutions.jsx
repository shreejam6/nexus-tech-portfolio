import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import IndustryCard from '../components/IndustryCard'
import Section from '../components/ui/Section'
import Reveal from '../components/ui/Reveal'
import Glow from '../components/ui/Glow'
import Icon from '../components/icons/Icon'
import { panel } from '../components/ui/styles'
import { industries } from '../data/industries'

/** Industry solutions as tabs. Deep links: /#solution-<slug>. */
export default function Solutions() {
  const [active, setActive] = useState(industries[0].slug)
  const { hash } = useLocation()

  useEffect(() => {
    if (hash.startsWith('#solution-')) {
      const slug = hash.slice('#solution-'.length)
      if (industries.some((i) => i.slug === slug)) setActive(slug)
    }
  }, [hash])
  // Menu links select the industry even when the URL is already on it.
  useEffect(() => {
    const onAnchor = (e) => {
      const slug = String(e.detail).startsWith('solution-') ? String(e.detail).slice('solution-'.length) : null
      if (slug && industries.some((i) => i.slug === slug)) setActive(slug)
    }
    window.addEventListener('nexus:anchor', onAnchor)
    return () => window.removeEventListener('nexus:anchor', onAnchor)
  }, [])

  const current = industries.find((i) => i.slug === active)

  return (
    <Section id="solutions">
      <Glow className="top-0 -left-72" />
      <SectionHeading
        align="center"
        eyebrow="03 · Industries & Solutions"
        title="Technology Designed for Every Industry."
        description="Each industry runs differently. Pick yours to see what we build and the difference it makes."
      />

      <Reveal className="no-scrollbar mt-12 -mx-5 overflow-x-auto px-5 sm:mx-0 sm:flex sm:justify-center sm:px-0">
        <div role="tablist" aria-label="Industries" className="flex w-max gap-1 rounded-[1.6rem] border border-edge bg-ink-2/85 p-1.5 sm:w-auto sm:flex-wrap">
          {industries.map((ind) => {
            const on = ind.slug === active
            return (
              <button
                key={ind.slug}
                id={`solution-${ind.slug}`}
                role="tab"
                type="button"
                aria-selected={on}
                aria-controls="solution-panel"
                onClick={() => setActive(ind.slug)}
                className={`relative isolate inline-flex scroll-mt-28 items-center gap-2.5 rounded-full border px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-300 ${on ? 'border-transparent text-white' : 'border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-white'}`}
              >
                {on && <motion.span layoutId="sol-active" transition={{ type: 'spring', stiffness: 380, damping: 34 }} className="absolute inset-0 -z-10 rounded-full bg-brand shadow-[0_8px_28px_-8px_rgb(21_86_219/0.9)]" aria-hidden="true" />}
                <Icon name={ind.icon} className="h-4 w-4" />{ind.title}
              </button>
            )
          })}
        </div>
      </Reveal>

      <Reveal id="solution-panel" role="tabpanel" aria-label={current.title} className={`mt-8 overflow-hidden p-6 sm:p-9 xl:p-11 ${panel}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={current.slug} initial={{ opacity: 0, filter: 'blur(4px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, filter: 'blur(4px)' }} transition={{ duration: 0.3 }}>
            <IndustryCard industry={current} />
          </motion.div>
        </AnimatePresence>
      </Reveal>
    </Section>
  )
}
