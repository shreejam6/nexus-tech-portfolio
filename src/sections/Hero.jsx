import { useRef } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import Button from '../components/Button'
import NexusVisual from '../components/visuals/NexusVisual'

const ease = [0.16, 1, 0.3, 1]
const strip = ['Custom Software', 'CRM Systems', 'Business Automation', 'API Integrations', 'Data & BI', 'Web & Mobile Apps', 'UI/UX Design', 'Dashboards & Reporting']

/** One headline line that slides up from behind a mask. */
function Line({ children, delay }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1, delay, ease }}>
        {children}
      </motion.span>
    </span>
  )
}

export default function Hero() {
  const ref = useRef(null)

  // Scroll: the visual drifts and fades as the hero leaves the screen.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const visualOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2])
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 60])

  // Mouse: the visual tilts gently towards the cursor.
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-9, 9]), { stiffness: 120, damping: 18 })
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 18 })
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => { px.set(0); py.set(0) }

  return (
    <section ref={ref} id="top" className="relative pt-28 text-white sm:pt-32 lg:pt-36" onPointerMove={onMove} onPointerLeave={onLeave}>
      {/* Grid fades out softly so the hero melts into the next section */}
      <div className="bg-grid-dark pointer-events-none absolute inset-x-0 top-0 h-[120%] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_30%,#000_30%,transparent_100%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute top-[-10%] left-[60%] h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-brand/20 blur-[140px]" aria-hidden="true" />

      <div className="container-x relative grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
        <motion.div style={{ y: copyY }} className="relative z-10 py-6 lg:py-16">
          <motion.p
            initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.7, ease }}
            className="inline-flex items-center gap-2.5 rounded-full border border-edge bg-ink-2/70 py-1.5 pr-4 pl-1.5 text-[12px] whitespace-nowrap text-slate-300 backdrop-blur-md sm:text-[13px]"
          >
            <span className="rounded-full bg-brand px-2 py-0.5 text-[11px] font-semibold text-white">NexEdge Systems</span>
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="fx-ping absolute inline-flex h-full w-full rounded-full bg-lime/70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lime" />
            </span>
            Technology &amp; Software Development
          </motion.p>

          <h1 className="mt-8 text-[2.9rem] leading-[0.98] font-extrabold tracking-[-0.035em] sm:text-7xl lg:text-[5.4rem]">
            <Line delay={0.1}>WE BUILD</Line>
            <Line delay={0.22}>
              WHAT&apos;S <span className="fx-gradient-text">NEXT.</span>
            </Line>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.45, ease }}
            className="mt-7 font-display text-xl font-semibold text-slate-100 sm:text-2xl"
          >
            Turning Ideas Into Powerful Digital Solutions.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.55, ease }}
            className="mt-4 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            We help businesses innovate, automate and grow through custom software development, intelligent systems and technology solutions.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.65, ease }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <Button to="/#contact" size="lg" arrow>Let&apos;s Discuss Your Project</Button>
            <Button to="/#services" size="lg" variant="outlineDark">Explore Our Services</Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, delay: 0.25, ease }}
          style={{ y: visualY }}
          className="relative mx-auto w-full max-w-[560px] px-6 [perspective:1200px] sm:px-10 lg:px-4"
        >
          <motion.div style={{ rotateX, rotateY, opacity: visualOpacity }} className="[transform-style:preserve-3d]">
            <NexusVisual />
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.9 }}
        className="fx-marquee relative mt-12 overflow-hidden py-6 lg:mt-16"
      >
        <ul className="fx-marquee-track text-[13px] font-medium text-slate-500" aria-label="What we build">
          {[...strip, ...strip].map((s, i) => (
            <li key={`${s}-${i}`} className="flex items-center gap-2.5 px-6 whitespace-nowrap transition-colors hover:text-white sm:px-8" aria-hidden={i >= strip.length || undefined}>
              <span className={`h-1 w-1 rounded-full ${i % 4 === 2 ? 'bg-lime' : 'bg-sky'}`} aria-hidden="true" />
              {s}
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
