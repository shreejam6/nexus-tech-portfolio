import { useCallback, useState } from 'react'
import { Play } from 'lucide-react'
import Modal from '../../components/ui/Modal'
import VideoPlayer from '../../components/ui/VideoPlayer'
import Reveal from '../../components/ui/Reveal'
import { Eyebrow, Hl, PillButton, SpinBadge, Title } from '../../components/v2/Kit'
import { projects, projectTypes } from '../../data/projects'
import { clients } from '../../data/clients'

const get = (slug) => projects.find((p) => p.slug === slug)

/** A project screen; opens its demo video. */
function ProjectTile({ project, onOpen, className = '', tall = false }) {
  if (!project) return null
  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      aria-haspopup="dialog"
      className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-3xl border border-white/10 bg-night p-6 text-left ${tall ? 'min-h-[420px]' : 'min-h-[300px] lg:min-h-[260px]'} ${className}`}
    >
      <img src={project.video.poster} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
      <span className="absolute inset-0 -z-10 bg-gradient-to-t from-night from-30% via-night/80 via-55% to-night/5" aria-hidden="true" />
      <span className="absolute top-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-mint text-ink transition-transform duration-300 group-hover:scale-110" aria-hidden="true">
        <Play className="ml-0.5 h-5 w-5" fill="currentColor" />
      </span>
      <span className="flex flex-wrap gap-2">
        <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">{projectTypes[project.type]?.label}</span>
        <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">{project.category}</span>
      </span>
      <span className={`mt-3 block font-display font-bold text-white ${tall ? 'text-2xl sm:text-[1.7rem]' : 'text-xl'}`}>{project.title}</span>
      <span className="mt-2 block text-[14px] leading-relaxed text-white/80">{project.summary}</span>
    </button>
  )
}

/** Our work as a bento grid of real project demos. */
export default function Work() {
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])

  return (
    <section id="portfolio" className="relative py-16 sm:py-20 lg:py-28">
      <div className="container-x">
        <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Eyebrow>Our Work</Eyebrow>
            <Title>Real projects. <Hl>Real software.</Hl></Title>
          </div>
          <PillButton to="/#contact" variant="outline">Start Your Project</PillButton>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <Reveal><ProjectTile project={get('ghanatva-legtech-company-profile')} onOpen={setOpen} className="h-full" /></Reveal>
          <Reveal delay={0.08} className="lg:row-span-2"><ProjectTile project={get('nexcrm-real-estate-crm')} onOpen={setOpen} tall className="h-full" /></Reveal>
          <Reveal delay={0.16}><ProjectTile project={get('yes-academy-tl-dashboard')} onOpen={setOpen} className="h-full" /></Reveal>

          <Reveal className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-aqua to-mint p-7 text-ink">
            <div>
              <p className="font-display text-5xl font-extrabold">{clients.length}</p>
              <p className="mt-2 font-display text-lg font-bold">Client brands trust us with their technology</p>
            </div>
            <ul className="mt-6 grid grid-cols-2 gap-3">
              {clients.map((c) => (
                <li key={c.name} className="flex h-16 items-center justify-center rounded-xl bg-white p-2.5" title={c.name}>
                  <img src={c.logo} alt={c.name} className="max-h-full max-w-full object-contain" loading="lazy" />
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.16}><ProjectTile project={get('oam-billing-software')} onOpen={setOpen} className="h-full" /></Reveal>

          <Reveal><ProjectTile project={get('house-of-mandala-art-website')} onOpen={setOpen} className="h-full" /></Reveal>
          <Reveal delay={0.08} className="lg:col-span-2"><ProjectTile project={get('dialed-by-kush-website')} onOpen={setOpen} className="h-full" /></Reveal>

          <Reveal className="lg:col-span-2"><ProjectTile project={get('clinic-booking-website')} onOpen={setOpen} className="h-full" /></Reveal>
          <Reveal delay={0.16} className="md:col-span-2 lg:col-span-1 flex flex-col items-center justify-center gap-5 rounded-3xl border border-dashed border-white/20 p-7 text-center">
            <SpinBadge to="/#contact" text="YOUR PROJECT NEXT" repeat={2} size={120} tone="mint" label="Start your project" />
            <p className="font-display text-lg font-bold text-white">Your project could be next.</p>
          </Reveal>
        </div>
      </div>

      <Modal open={Boolean(open)} onClose={close} title={open?.title ?? ''} label={open && projectTypes[open.type]?.label} wide>
        {open && (
          <div>
            <VideoPlayer src={open.video.src} webm={open.video.webm} poster={open.video.poster} title={open.title} duration={open.video.duration} className="aspect-video rounded-xl" />
            <p className="mt-6 text-[15px] leading-relaxed text-slate-300">{open.overview ?? open.summary}</p>
            {open.technologies?.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2">
                {open.technologies.map((t) => <li key={t} className="rounded-full border border-white/12 px-3 py-1 text-xs text-slate-300">{t}</li>)}
              </ul>
            )}
          </div>
        )}
      </Modal>
    </section>
  )
}
