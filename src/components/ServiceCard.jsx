import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import AnchorLink from './AnchorLink'
import Button from './Button'
import Icon from './icons/Icon'
import { chip, label } from './ui/styles'
import { getIndustry } from '../data/industries'

const ease = [0.16, 1, 0.3, 1]
const item = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } } }

/** Short, scannable service detail shown in the service popup. */
export default function ServiceCard({ service, onNavigate }) {
  return (
    <motion.article aria-label={service.title} initial="hidden" animate="show" transition={{ staggerChildren: 0.05 }}>
      <motion.div variants={item} className="flex items-center gap-4">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-sky text-white shadow-[0_12px_32px_-10px_rgb(57_131_255/0.9)]">
          <Icon name={service.icon} className="h-6 w-6" />
        </span>
        <p className="text-[1.05rem] leading-relaxed text-slate-200">{service.short}</p>
      </motion.div>

      <motion.div variants={item} className="mt-8">
        <h4 className={label}>What we deliver</h4>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {service.deliverables.map((d) => (
            <li key={d} className="flex gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3.5 text-[14.5px] leading-snug text-slate-200">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime/15 text-lime"><Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" /></span>{d}
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div variants={item} className="mt-8">
        <h4 className={label}>Technologies &amp; capabilities</h4>
        <ul className="mt-3 flex flex-wrap gap-2">
          {service.capabilities.map((c) => <li key={c} className={chip}>{c}</li>)}
        </ul>
      </motion.div>

      <motion.div variants={item} className="mt-8">
        <h4 className={label}>Industries</h4>
        <ul className="mt-3 flex flex-wrap gap-2">
          {service.industries.map(getIndustry).filter(Boolean).map((ind) => (
            <li key={ind.slug}>
              <AnchorLink to={`/#solution-${ind.slug}`} onClick={onNavigate} className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-sm text-slate-200 transition-colors duration-300 hover:border-sky/60 hover:bg-sky/10 hover:text-white">
                <Icon name={ind.icon} className="h-3.5 w-3.5 text-sky" />{ind.title}
              </AnchorLink>
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div variants={item} className="mt-9 flex flex-col gap-4 border-t border-white/[0.07] pt-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-400">Have a project like this in mind?</p>
        <div className="flex flex-wrap gap-3">
          <Button to={`/services/${service.slug}`} onClick={onNavigate} variant="outline">Full details</Button>
          <Button to={`/?service=${service.slug}#contact`} onClick={onNavigate} arrow>Discuss this project</Button>
        </div>
      </motion.div>
    </motion.article>
  )
}
