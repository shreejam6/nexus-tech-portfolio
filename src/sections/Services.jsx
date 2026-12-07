import { useCallback, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import Section from '../components/ui/Section'
import Modal from '../components/ui/Modal'
import Glow from '../components/ui/Glow'
import Icon from '../components/icons/Icon'
import { Stagger, StaggerItem, Tilt } from '../components/fx/Motion'
import { iconTile, panel, panelHover } from '../components/ui/styles'
import { services } from '../data/services'
import { scrollToElement } from '../lib/scroll'

const WIDE = new Set([0, services.length - 1])
const slugFrom = (frag) => (frag?.startsWith('service-') ? frag.slice('service-'.length) : null)

/** Mini code editor used on the wide "custom software" card. */
function CodeVisual() {
  const lines = [[18, 'bg-sky/70', 34], [30, 'bg-lime/70', 22], [30, 'bg-white/25', 40], [42, 'bg-sky/50', 28], [30, 'bg-white/20', 18], [18, 'bg-sky/70', 12]]
  return (
    <div className="rounded-xl border border-white/[0.08] bg-ink/80 p-4" aria-hidden="true">
      <div className="mb-3 flex gap-1.5"><i className="h-2 w-2 rounded-full bg-white/15" /><i className="h-2 w-2 rounded-full bg-white/15" /><i className="h-2 w-2 rounded-full bg-white/15" /></div>
      <div className="space-y-2">
        {lines.map(([indent, color, w], i) => (
          <motion.div
            key={i}
            className={`h-2 rounded-full ${color}`}
            style={{ marginLeft: indent - 18 }}
            initial={{ width: 0 }}
            whileInView={{ width: `${w * 2}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 + i * 0.09, ease: [0.16, 1, 0.3, 1] }}
          />
        ))}
      </div>
    </div>
  )
}

/** Mini bar chart used on the wide "dashboards" card. */
function ChartVisual() {
  const bars = [38, 62, 48, 80, 56, 92, 70]
  return (
    <div className="flex h-full min-h-28 items-end gap-2 rounded-xl border border-white/[0.08] bg-ink/80 p-4" aria-hidden="true">
      {bars.map((h, i) => (
        <motion.span
          key={i}
          className={`flex-1 rounded-t-md ${i === 5 ? 'bg-gradient-to-t from-brand to-lime' : 'bg-gradient-to-t from-brand/60 to-sky/80'}`}
          initial={{ height: 0 }}
          whileInView={{ height: `${h}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
    </div>
  )
}

function ServiceTile({ service, index, onOpen }) {
  const wide = WIDE.has(index)
  return (
    <Tilt max={wide ? 3 : 5} className="h-full">
      <button
        type="button"
        id={`service-${service.slug}`}
        onClick={() => onOpen(service.slug)}
        aria-haspopup="dialog"
        className={`group relative flex h-full w-full scroll-mt-28 flex-col overflow-hidden p-7 text-left ${panel} ${panelHover} ${wide ? 'md:grid md:grid-cols-[1fr_1fr] md:gap-8' : ''}`}
      >
        {/* oversized watermark icon */}
        <Icon
          name={service.icon}
          className="pointer-events-none absolute -right-8 -bottom-8 h-40 w-40 -rotate-12 text-white/[0.025] transition-all duration-700 group-hover:scale-110 group-hover:-rotate-6 group-hover:text-sky/[0.07]"
        />
        <div className="relative flex h-full flex-col">
          <div className="flex items-start justify-between">
            <span className={iconTile}><Icon name={service.icon} className="h-5 w-5" /></span>
            <span className="font-display text-sm font-bold text-slate-600">{String(index + 1).padStart(2, '0')}</span>
          </div>
          <h3 className="mt-6 text-xl leading-snug font-bold text-white">{service.homeTitle ?? service.title}</h3>
          <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-slate-400">{service.short}</p>
          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Highlights">
            {service.capabilities.slice(0, 3).map((c) => (
              <li key={c} className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-1 text-xs text-slate-300">{c}</li>
            ))}
          </ul>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-sky">
            View details
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </span>
        </div>
        {wide && (
          <div className="relative mt-6 hidden md:mt-0 md:block">
            {index === 0 ? <CodeVisual /> : <ChartVisual />}
          </div>
        )}
      </button>
    </Tilt>
  )
}

/**
 * All services as a visual grid. A card opens a short detail popup.
 * Deep links (/#service-<slug>) from the menu open that service directly.
 */
export default function Services() {
  const [open, setOpen] = useState(null)
  const { hash } = useLocation()
  const close = useCallback(() => setOpen(null), [])

  // From a menu link or deep link: jump straight to the card (so closing the popup
  // leaves the visitor in Services) and open its details immediately.
  const reveal = useCallback((slug) => {
    if (!slug || !services.some((s) => s.slug === slug)) return
    scrollToElement(document.getElementById(`service-${slug}`), { instant: true })
    setOpen(slug)
  }, [])

  // Open from a deep link on page load / navigation…
  useEffect(() => {
    reveal(slugFrom(hash.slice(1)))
  }, [hash, reveal])
  // …and every time a menu link to a service is clicked, even if the URL is unchanged.
  useEffect(() => {
    const onAnchor = (e) => reveal(slugFrom(e.detail))
    window.addEventListener('nexus:anchor', onAnchor)
    return () => window.removeEventListener('nexus:anchor', onAnchor)
  }, [reveal])

  const current = services.find((s) => s.slug === open)

  return (
    <Section id="services">
      <Glow className="top-1/3 -right-72" color="bg-sky/10" />
      <SectionHeading
        align="center"
        eyebrow="02 · Services"
        title="Technology Solutions Built Around Your Business."
        description="Ten disciplines, one team. Tap any service to see what it includes."
      />

      <Stagger as="ul" className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
        {services.map((s, i) => (
          <StaggerItem as="li" key={s.slug} className={WIDE.has(i) ? 'md:col-span-2' : ''}>
            <ServiceTile service={s} index={i} onOpen={setOpen} />
          </StaggerItem>
        ))}
      </Stagger>

      <Modal open={Boolean(current)} onClose={close} title={current?.title ?? ''} label="Service" wide>
        {current && <ServiceCard key={current.slug} service={current} onNavigate={close} />}
      </Modal>
    </Section>
  )
}
