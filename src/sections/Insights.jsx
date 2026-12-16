import { useCallback, useMemo, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Section from '../components/ui/Section'
import Reveal from '../components/ui/Reveal'
import Modal from '../components/ui/Modal'
import Badge from '../components/ui/Badge'
import FilterChips from '../components/ui/FilterChips'
import { postCategories, posts } from '../data/posts'
import { AnimatePresence, motion } from 'framer-motion'
import { Tilt } from '../components/fx/Motion'
import { panel, panelHover } from '../components/ui/styles'

export default function Insights({ intro }) {
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])
  const list = useMemo(() => (cat === 'All' ? posts : posts.filter((p) => p.category === cat)), [cat])

  return (
    <Section id="insights">
      {intro ?? (
        <SectionHeading
        eyebrow="07 · Insights"
        title="Ideas on technology, software and business."
        description="Practical thinking for business owners on building, automating and growing with technology."
      />
      )}
      <Reveal className="mt-12 flex flex-col gap-4">
        <FilterChips label="Filter articles by category" options={['All', ...postCategories]} value={cat} onChange={setCat} />
        <p className="inline-flex items-center gap-2 text-xs text-amber-200/80">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-300" aria-hidden="true" />Editorial drafts — not yet published
        </p>
      </Reveal>

      <motion.ul layout className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p, i) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
              viewport={{ once: true, margin: '0px 0px -8% 0px' }}
              transition={{ duration: 0.6, delay: 0.06 * (i % 3), ease: [0.16, 1, 0.3, 1] }}
            >
              <Tilt max={4} className="h-full">
                <button
                  type="button"
                  onClick={() => setOpen(p)}
                  aria-haspopup="dialog"
                  className={`group flex h-full w-full flex-col p-7 text-left ${panel} ${panelHover}`}
                >
                  <span className="flex flex-wrap items-center gap-2">
                    <Badge tone="blue">{p.category}</Badge>
                    {p.status !== 'published' && <Badge tone="amber">Draft</Badge>}
                    <span className="text-xs text-slate-500">{p.readTime}</span>
                  </span>
                  <span className="mt-5 font-display text-xl leading-snug font-bold text-white transition-colors duration-300 group-hover:text-sky">{p.title}</span>
                  <span className="mt-3 flex-1 leading-relaxed text-slate-300">{p.excerpt}</span>
                  <span className="mt-6 inline-flex items-center gap-1.5 border-t border-white/[0.07] pt-5 text-sm font-semibold text-sky">
                    Read article <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </button>
              </Tilt>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {list.length === 0 && <p className="mt-6 text-slate-400">No articles in {cat} yet.</p>}

      <Modal open={Boolean(open)} onClose={close} title={open?.title ?? ''} label={open?.category}>
        {open && (
          <article>
            {open.status !== 'published' && (
              <p className="mb-8 rounded-lg border border-amber-300/25 bg-amber-400/[0.08] p-4 text-sm text-amber-100" role="note">
                <strong className="font-semibold">Editorial draft</strong> — placeholder content awaiting review, not yet published.
              </p>
            )}
            <p className="text-lg leading-relaxed text-slate-300">{open.excerpt}</p>
            <div className="mt-8 space-y-8">
              {open.body.map((b) => (
                <section key={b.heading}>
                  <h3 className="font-display text-xl font-bold text-white">{b.heading}</h3>
                  <p className="mt-3 leading-relaxed text-slate-300">{b.text}</p>
                </section>
              ))}
            </div>
          </article>
        )}
      </Modal>
    </Section>
  )
}
