import { motion } from 'framer-motion'
import { ArrowDown, Check, X } from 'lucide-react'
import Button from './Button'
import Icon from './icons/Icon'
import { label, subPanel } from './ui/styles'
import { getProduct } from '../data/products'

const ease = [0.16, 1, 0.3, 1]
const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }

/**
 * One industry at a glance: what we build (tiles) and the change it brings
 * (a before → after comparison), instead of long paragraphs.
 */
export default function IndustryCard({ industry }) {
  const product = industry.relatedProduct && getProduct(industry.relatedProduct)
  return (
    <motion.article aria-label={`${industry.title} solutions`} initial="hidden" animate="show" transition={{ staggerChildren: 0.05 }}>
      {/* Header */}
      <motion.div variants={item} className="flex flex-col gap-6 border-b border-white/[0.07] pb-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-5">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-sky text-white shadow-[0_14px_36px_-10px_rgb(57_131_255/0.9)]">
            <Icon name={industry.icon} className="h-7 w-7" />
          </span>
          <div>
            <h3 className="text-2xl font-bold text-white sm:text-3xl">{industry.title}</h3>
            <p className="mt-1.5 max-w-xl text-[15px] leading-relaxed text-slate-400">{industry.short}</p>
          </div>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Button to={`/?industry=${encodeURIComponent(industry.title)}#contact`} arrow>Discuss your needs</Button>
          {product && <Button to="/#products" variant="outline">See {product.name}</Button>}
        </div>
      </motion.div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_1fr]">
        {/* What we build */}
        <div>
          <motion.h4 variants={item} className={label}>What we build</motion.h4>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {industry.solutions.map((s, i) => (
              <motion.li
                variants={item}
                key={s.title}
                className={`group relative overflow-hidden p-5 transition-colors duration-300 hover:border-sky/30 hover:bg-sky/[0.05] ${subPanel}`}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand/20 font-display text-xs font-bold text-sky transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="mt-4 font-display text-[1.05rem] font-bold text-white">{s.title}</p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-slate-400">{s.text}</p>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Before → after */}
        <motion.div variants={item}>
          <h4 className={label}>The difference</h4>
          <div className="mt-4 flex flex-col gap-2">
            <div className="rounded-xl border border-amber-300/15 bg-amber-400/[0.05] p-5">
              <p className="text-xs font-bold tracking-[0.12em] text-amber-200/80 uppercase">Today</p>
              <ul className="mt-3 space-y-2.5">
                {industry.challenges.map((c) => (
                  <li key={c} className="flex gap-2.5 text-[14px] leading-snug text-slate-300">
                    <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-amber-400/15 text-amber-300"><X className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" /></span>{c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative z-10 -my-4 flex justify-center" aria-hidden="true">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-edge bg-ink-3 text-sky shadow-[0_0_20px_rgb(57_131_255/0.4)]">
                <ArrowDown className="h-4 w-4" />
              </span>
            </div>
            <div className="rounded-xl border border-lime/20 bg-lime/[0.05] p-5">
              <p className="text-xs font-bold tracking-[0.12em] text-lime uppercase">With NexEdge Systems</p>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {industry.benefits.map((b) => (
                  <li key={b} className="flex gap-2.5 text-[14px] leading-snug text-slate-200">
                    <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-lime/15 text-lime"><Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" /></span>{b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.article>
  )
}
