import { useCallback, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Tilt } from '../components/fx/Motion'
import { ArrowRight, Info } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import Button from '../components/Button'
import Section from '../components/ui/Section'
import Reveal from '../components/ui/Reveal'
import Modal from '../components/ui/Modal'
import Glow from '../components/ui/Glow'
import FilterChips from '../components/ui/FilterChips'
import { ProjectTypeBadge } from '../components/ui/Badge'
import ProjectVisual from '../components/visuals/ProjectVisual'
import VideoPlayer from '../components/ui/VideoPlayer'
import { projectCategories, projects, projectTypes } from '../data/projects'
import { clients } from '../data/clients'

// Repeat the logos so one copy of the strip is wider than the screen; the
// track holds two identical copies and slides by half for a seamless loop.
const logoSet = Array.from({ length: 4 }, () => clients).flat()

function ClientLogos() {
  return (
    <Reveal className="mt-12">
      <p className="eyebrow text-slate-500">Companies we have worked with</p>
      <ul className="sr-only">
        {clients.map((c) => <li key={c.name}>{c.name}</li>)}
      </ul>
      <div className="fx-marquee relative mt-4 overflow-hidden py-6 sm:py-8" aria-hidden="true">
        <div className="fx-marquee-track fx-marquee-slow items-center">
          {[...logoSet, ...logoSet].map((c, i) => (
            <div key={i} className="logo-3d-wrap relative flex h-24 shrink-0 items-center px-8 sm:h-32 sm:px-14">
              <span className="pointer-events-none absolute inset-x-2 inset-y-0 rounded-full" style={{ background: `radial-gradient(closest-side, rgb(96 150 255 / ${c.glow ?? 0.16}), transparent)` }} aria-hidden="true" />
              <img
                src={c.logo} alt="" loading="lazy" decoding="async" draggable="false"
                style={{ '--h': `${c.height}px`, animationDelay: `${(i % clients.length) * -2.3}s` }}
                className="logo-3d relative h-[calc(var(--h)*0.75)] w-auto sm:h-(--h)"
              />
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  )
}

function CaseStudy({ project, onClose }) {
  const concept = project.type === 'concept'
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-2">
        <ProjectTypeBadge type={project.type} />
        <span className="text-sm text-slate-400">{project.category} · {project.industry}</span>
      </div>
      {concept && (
        <p className="flex gap-3 rounded-lg border border-amber-300/25 bg-amber-400/[0.08] p-4 text-sm text-amber-100" role="note">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          This is a concept demonstration. It shows how NexEdge Systems would approach this problem and is not a client engagement.
        </p>
      )}
      {project.video ? (
        <VideoPlayer {...project.video} title={project.title} className="aspect-[16/9] rounded-xl border border-white/10" />
      ) : (
        <>
          <ProjectVisual visual={project.visual} className="aspect-[16/9] rounded-xl" />
          <p className="-mt-5 text-xs text-slate-500">Illustrative visual — real screenshots will be added when available.</p>
        </>
      )}
      {[
        ['Project overview', project.overview],
        ['Business challenge', project.challenge],
        [concept ? 'Proposed solution' : 'Solution', project.solution],
      ].map(([h, t]) => (
        <div key={h}>
          <h3 className="font-display text-lg font-bold text-white">{h}</h3>
          <p className="mt-2 leading-relaxed text-slate-300">{t}</p>
        </div>
      ))}
      <div>
        <h3 className="font-display text-lg font-bold text-white">Technologies</h3>
        <ul className="mt-3 flex flex-wrap gap-2">{project.technologies.map((t) => <li key={t} className="rounded-md border border-white/10 px-2.5 py-1 text-sm text-slate-300">{t}</li>)}</ul>
      </div>
      <div>
        <h3 className="font-display text-lg font-bold text-white">Results</h3>
        {project.results.length ? (
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-slate-300">{project.results.map((r) => <li key={r}>{r}</li>)}</ul>
        ) : (
          <p className="mt-2 text-slate-400">{concept ? 'Not applicable — this is a concept demonstration.' : 'Results will be published once they have been measured and verified.'}</p>
        )}
      </div>
      <div className="flex flex-wrap gap-3 border-t border-white/8 pt-6">
        {project.link && <Button to="/#products" onClick={onClose} arrow>View product</Button>}
        <Button to="/#contact" variant="outline" onClick={onClose}>Discuss a similar project</Button>
      </div>
    </div>
  )
}

function FeaturedProject({ project, onOpen, index, centered }) {
  return (
    <Reveal delay={0.08 * index} className={`h-full${centered ? " md:col-span-2 md:mx-auto md:w-[calc(50%-0.75rem)]" : ""}`}>
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-edge bg-ink-2/85 transition-colors duration-500 hover:border-white/20">
        <VideoPlayer {...project.video} title={project.title} className="aspect-[16/9] border-b border-white/8" />
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="flex flex-wrap items-center gap-2">
            <ProjectTypeBadge type={project.type} />
            <span className="text-xs font-medium text-slate-400">{project.category} · {project.industry}</span>
          </div>
          <h3 className="mt-4 text-xl font-bold text-white">{project.title}</h3>
          <p className="mt-2 flex-1 text-[15px] leading-relaxed text-slate-300">{project.summary}</p>
          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
            {project.technologies.map((t) => (
              <li key={t} className="rounded border border-white/10 px-2 py-0.5 text-xs text-slate-400">{t}</li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => onOpen(project)}
            aria-haspopup="dialog"
            className="mt-6 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-sky transition-colors hover:text-white"
          >
            View case study <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </button>
        </div>
      </article>
    </Reveal>
  )
}

const featured = projects.filter((p) => p.video)
const others = projects.filter((p) => !p.video)
const otherCategories = projectCategories.filter((c) => others.some((p) => p.category === c))

export default function Work() {
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])
  const list = useMemo(() => (cat === 'All' ? others : others.filter((p) => p.category === cat)), [cat])
  const counts = useMemo(() => ({ All: others.length, ...Object.fromEntries(otherCategories.map((c) => [c, others.filter((p) => p.category === c).length])) }), [])

  return (
    <Section id="portfolio">
      <Glow className="top-20 -right-60" color="bg-sky/10" />
      <SectionHeading
        eyebrow="06 · Our Work"
        title="Turning Ideas Into Digital Reality."
        description="Real projects we have delivered, with demo videos, followed by our own products and concept demonstrations — each clearly labelled."
      />

      {clients.length > 0 && <ClientLogos />}

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {featured.map((p, i) => <FeaturedProject key={p.slug} project={p} onOpen={setOpen} index={i} centered={featured.length % 2 === 1 && i === featured.length - 1} />)}
      </div>

      <Reveal className="mt-16">
        <h3 className="font-display text-2xl font-bold text-white">Products &amp; concept work</h3>
        <p className="mt-2 max-w-2xl text-slate-400">Our own products, plus concept demonstrations that show how we would approach common business problems.</p>
      </Reveal>

      <Reveal className="mt-8 flex flex-col gap-4">
        <FilterChips label="Filter projects by category" options={['All', ...otherCategories]} value={cat} onChange={setCat} counts={counts} />
        <ul className="flex flex-wrap items-center gap-2" aria-label="Label legend">
          <li className="mr-1 text-xs text-slate-500">Labels:</li>
          {Object.keys(projectTypes).map((k) => <li key={k}><ProjectTypeBadge type={k} /></li>)}
        </ul>
      </Reveal>

      <p className="sr-only" aria-live="polite">Showing {list.length} projects</p>
      <motion.div layout className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
              viewport={{ once: true, margin: '0px 0px -8% 0px' }}
              transition={{ duration: 0.6, delay: 0.06 * (i % 3), ease: [0.16, 1, 0.3, 1] }}
            >
              <Tilt max={4} className="h-full">
                <ProjectCard project={p} onOpen={setOpen} />
              </Tilt>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {list.length === 0 && <p className="mt-10 text-slate-400">No entries in this category yet — case studies will appear here as projects are completed.</p>}

      <Modal open={Boolean(open)} onClose={close} title={open?.title ?? ''} label="Case study" wide>
        {open && <CaseStudy project={open} onClose={close} />}
      </Modal>
    </Section>
  )
}
