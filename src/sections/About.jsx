import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import Section from '../components/ui/Section'
import Reveal from '../components/ui/Reveal'
import AnchorLink from '../components/AnchorLink'
import { ScrollHighlight, Stagger, StaggerItem, Tilt } from '../components/fx/Motion'
import { iconTile, label, panel, panelHover } from '../components/ui/styles'
import Glow from '../components/ui/Glow'
import Icon from '../components/icons/Icon'
import { site } from '../data/site'
import { LinkedInIcon } from '../components/icons/SocialIcons'

const ease = [0.16, 1, 0.3, 1]

const pillars = [
  { icon: 'CodeXml', title: 'Technology Services', text: 'Custom software, CRMs, web and mobile apps, automation and integrations built for clients.', to: '/#services', cta: 'Explore services' },
  { icon: 'Package', title: 'Our Own Products', text: 'Software products we design and own, starting with NEXCRM for real estate sales teams.', to: '/#products', cta: 'See NEXCRM' },
  { icon: 'Building2', title: 'Industry Solutions', text: 'Systems shaped around how real estate, education, retail and growing businesses work.', to: '/#solutions', cta: 'View industries' },
]

const values = [
  { icon: 'Lightbulb', title: 'Innovation', text: 'Better ways to solve problems, not just familiar ones.' },
  { icon: 'ShieldCheck', title: 'Integrity', text: 'Honest advice and commitments we keep.' },
  { icon: 'Sparkles', title: 'Quality', text: 'Careful engineering and thoughtful design.' },
  { icon: 'Heart', title: 'Customer Focus', text: 'Your outcomes are the measure of our work.' },
  { icon: 'Compass', title: 'Continuous Learning', text: 'We keep pace with technology, deliberately.' },
  { icon: 'Handshake', title: 'Collaboration', text: 'An extension of your team, not a distant vendor.' },
]

const initials = (name) => name.split(' ').map((w) => w[0]).slice(0, 2).join('')

function FounderCard({ founder }) {
  return (
    <div className={`group flex h-full flex-col p-7 sm:p-8 ${panel} ${panelHover}`}>
      <div className="flex items-center gap-5">
        {founder.photo ? (
          <img src={founder.photo} alt={founder.name} width="96" height="96" loading="lazy" decoding="async"
            className="h-24 w-24 shrink-0 rounded-2xl bg-ink-2 object-cover ring-1 ring-white/10" />
        ) : (
          <span aria-hidden="true"
            className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand to-sky/70 font-display text-2xl font-bold text-white ring-1 ring-white/10">
            {initials(founder.name)}
          </span>
        )}
        <div className="min-w-0">
          <h4 className="font-display text-xl font-bold text-white">{founder.name}</h4>
          <p className="mt-1 text-sm font-semibold text-sky">{founder.role}</p>
        </div>
      </div>
      <p className="mt-6 flex-1 leading-relaxed text-slate-300">{founder.focus}</p>
      {founder.linkedin && (
        <a href={founder.linkedin} target="_blank" rel="noopener noreferrer"
          className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-edge px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-sky/60 hover:text-white"
          aria-label={`${founder.name} on LinkedIn (opens in a new tab)`}>
          <LinkedInIcon className="h-4 w-4" />
          Connect on LinkedIn
        </a>
      )}
    </div>
  )
}

function ConvergenceVisual() {
  // Three equal circles; each label sits in the centre of its circle's own (non-overlapping) area.
  const R = 84
  const circles = [
    { cx: 126, cy: 128, label: 'Business', sub: 'understanding', lx: 92, ly: 106 },
    { cx: 214, cy: 128, label: 'Technology', sub: 'engineering', lx: 248, ly: 106 },
    { cx: 170, cy: 204, label: 'Creativity', sub: 'design', lx: 170, ly: 248 },
  ]
  return (
    <figure className="relative mx-auto w-full max-w-md">
      <svg viewBox="0 0 340 312" className="w-full overflow-visible" role="img" aria-labelledby="conv-title">
        <title id="conv-title">Business understanding, technology and creativity converge into NexEdge Systems solutions</title>
        {circles.map((c, i) => (
          <motion.circle
            key={c.label}
            cx={c.cx} cy={c.cy} r={R}
            fill={i === 1 ? 'rgb(21 86 219 / 0.16)' : 'rgb(255 255 255 / 0.025)'}
            stroke={i === 1 ? '#3983FF' : 'rgb(255 255 255 / 0.2)'}
            strokeWidth="1.2"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: i * 0.12, ease }}
            style={{ transformOrigin: `${c.cx}px ${c.cy}px` }}
          />
        ))}
        {circles.map((c, i) => (
          <motion.g
            key={c.label + 't'}
            textAnchor="middle"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 + i * 0.12 }}
          >
            <text x={c.lx} y={c.ly} dominantBaseline="middle" className="fill-white font-display" fontSize="13.5" fontWeight="700">{c.label}</text>
            <text x={c.lx} y={c.ly + 17} dominantBaseline="middle" className="fill-slate-400" fontSize="10.5">{c.sub}</text>
          </motion.g>
        ))}
        {/* Hub sits at the centre of the shared area */}
        <circle cx="170" cy="153" r="30" fill="#1556DB" opacity="0.18" className="nexus-breathe" style={{ transformOrigin: '170px 153px' }} />
        <circle cx="170" cy="153" r="20" fill="#1556DB" />
        <path d="M164 160v-5.5a6 6 0 0 1 12 0v5.5" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        <circle cx="179.5" cy="143.5" r="2.8" fill="#8BD64A" />
      </svg>
      <figcaption className="mt-3 text-center text-xs font-medium tracking-[0.14em] text-slate-500 uppercase">Where solutions are made</figcaption>
    </figure>
  )
}

export default function About() {
  return (
    <Section id="about">
      <Glow className="top-40 -left-60" />

      {/* Intro */}
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="01 · About NexEdge Systems"
            title="Technology That Moves Businesses Forward."
            description="Every business has unique challenges. We combine technology, creativity and business understanding to make everyday operations simpler, smarter and more efficient."
          />
        </div>
        <Reveal delay={0.1}><ConvergenceVisual /></Reveal>
      </div>

      {/* What we do */}
      <Stagger as="ul" className="mt-14 grid gap-5 md:grid-cols-3 lg:mt-16">
        {pillars.map((p, i) => (
          <StaggerItem as="li" key={p.title}>
            <Tilt className={`group relative flex h-full flex-col p-7 ${panel} ${panelHover}`}>
              <div className="flex items-start justify-between">
                <span className={iconTile}><Icon name={p.icon} className="h-5 w-5" /></span>
                <span className="font-display text-sm font-bold text-slate-600">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="mt-6 text-xl font-bold text-white">{p.title}</h3>
              <p className="mt-2.5 flex-1 leading-relaxed text-slate-300">{p.text}</p>
              <AnchorLink to={p.to} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-sky after:absolute after:inset-0 after:rounded-2xl">
                {p.cta}
                <Icon name="ArrowUpRight" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </AnchorLink>
            </Tilt>
          </StaggerItem>
        ))}
      </Stagger>

      {/* Why we exist — words light up as you scroll */}
      <div className="mx-auto mt-20 lg:mt-24 max-w-4xl text-center">
        <Reveal><p className={label}>Why we exist</p></Reveal>
        <ScrollHighlight
          className="mt-8 font-display text-[1.6rem] leading-[1.35] font-semibold text-white sm:text-[2.1rem] lg:text-[2.5rem]"
          text="Many businesses run on spreadsheets, chat apps and tools that were never designed to work together. Technology should fit the business — not the other way around."
        />
        <Reveal delay={0.1}>
          <p className="mt-10 inline-flex items-center gap-3 rounded-full border border-edge bg-ink-2/80 px-5 py-2.5 text-[15px] text-slate-300">
            <span className="h-1.5 w-1.5 rounded-full bg-sky" aria-hidden="true" />
            “{site.message}”
          </p>
        </Reveal>
      </div>

      {/* Vision & mission */}
      <Stagger className="mt-20 lg:mt-24 grid gap-5 lg:grid-cols-2">
        {[
          { icon: 'Eye', label: 'Our Vision', text: 'To become a trusted technology partner for businesses by creating innovative, scalable and impactful digital solutions.' },
          { icon: 'Target', label: 'Our Mission', text: 'To simplify business challenges through technology, innovation and intelligent software solutions.' },
        ].map((b) => (
          <StaggerItem key={b.label} className={`group relative overflow-hidden p-8 sm:p-10 ${panel} ${panelHover}`}>
            <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-brand/20 blur-3xl transition-colors duration-700 group-hover:bg-sky/25" aria-hidden="true" />
            <div className="relative flex items-center gap-4">
              <span className={iconTile}><Icon name={b.icon} className="h-5 w-5" /></span>
              <p className="eyebrow text-sky">{b.label}</p>
            </div>
            <p className="relative mt-7 font-display text-[1.45rem] leading-snug font-semibold text-white sm:text-[1.7rem]">{b.text}</p>
          </StaggerItem>
        ))}
      </Stagger>

      {/* Founders */}
      <div className="mt-20 lg:mt-24">
        <SectionHeading align="center" as="h3" eyebrow="Leadership" title="Meet the founders." />
        <Stagger className="mx-auto mt-14 grid max-w-4xl gap-5 md:grid-cols-2">
          {site.founders.map((f) => (
            <StaggerItem key={f.name}><FounderCard founder={f} /></StaggerItem>
          ))}
        </Stagger>
      </div>

      {/* Values */}
      <div className="mt-20 lg:mt-24">
        <SectionHeading align="center" as="h3" title="The values behind every project." />
        <Stagger as="ul" className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
          {values.map((v) => (
            <StaggerItem as="li" key={v.title} className={`group flex gap-5 p-6 ${panel} ${panelHover}`}>
              <span className={iconTile}><Icon name={v.icon} className="h-5 w-5" /></span>
              <div>
                <p className="font-display text-lg font-bold text-white">{v.title}</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-slate-300">{v.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  )
}
