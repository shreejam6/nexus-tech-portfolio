import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import Icon from './icons/Icon'
import { panel } from './ui/styles'

const processSteps = [
  { icon: 'Compass', title: 'Discover', text: 'Understand the business, goals and challenges.' },
  { icon: 'ListChecks', title: 'Plan', text: 'Define requirements, features and development strategy.' },
  { icon: 'PenTool', title: 'Design', text: 'Create intuitive UI/UX and system architecture.' },
  { icon: 'CodeXml', title: 'Develop', text: 'Build and integrate the required solution.' },
  { icon: 'ShieldCheck', title: 'Test & Deploy', text: 'Perform testing, quality assurance and deployment.' },
  { icon: 'Rocket', title: 'Support & Scale', text: 'Maintain, improve and expand the solution.' },
]

/**
 * Vertical timeline whose glowing line fills as the visitor scrolls,
 * switching on each step as the line reaches it.
 */
export default function ProcessTimeline() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.6'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 })
  const [reached, setReached] = useState(-1)
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const step = Math.min(processSteps.length - 1, Math.floor(v * processSteps.length + 0.15))
    setReached((r) => (r === step ? r : step))
  })

  return (
    <ol ref={ref} className="relative mx-auto mt-16 max-w-4xl">
      {/* track + scroll-driven fill */}
      <span className="absolute top-2 bottom-2 left-[27px] w-px bg-white/[0.08] md:left-1/2" aria-hidden="true" />
      <motion.span
        style={{ scaleY: fill }}
        className="absolute top-2 bottom-2 left-[27px] w-[2px] origin-top -translate-x-[0.5px] bg-gradient-to-b from-brand via-sky to-lime shadow-[0_0_14px_rgb(57_131_255/0.8)] md:left-1/2"
        aria-hidden="true"
      />

      {processSteps.map((s, i) => {
        const on = i <= reached
        const right = i % 2 === 1
        return (
          <li key={s.title} className="relative grid grid-cols-[56px_1fr] gap-5 pb-8 last:pb-0 md:grid-cols-[1fr_56px_1fr] md:gap-8">
            <div className={`hidden md:block ${right ? 'md:order-1' : 'md:order-3'}`} />
            <div className="relative z-10 flex justify-center md:order-2">
              <span
                className={`flex h-14 w-14 items-center justify-center rounded-2xl border transition-all duration-500 ${on ? 'border-sky/60 bg-brand text-white shadow-[0_0_30px_rgb(57_131_255/0.6)]' : 'border-edge bg-ink-2 text-slate-500'}`}
              >
                <Icon name={s.icon} className="h-5 w-5" />
              </span>
            </div>
            <motion.div
              initial={{ opacity: 0, x: right ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '0px 0px -15% 0px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className={`p-6 transition-colors duration-500 ${panel} ${on ? 'border-sky/25' : ''} ${right ? 'md:order-3' : 'md:order-1 md:text-right'}`}
            >
              <p className={`font-display text-xs font-bold tracking-[0.14em] uppercase transition-colors duration-500 ${on ? 'text-lime' : 'text-slate-500'}`}>Step {String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-2 text-xl font-bold text-white">{s.title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-slate-300">{s.text}</p>
            </motion.div>
          </li>
        )
      })}
    </ol>
  )
}
