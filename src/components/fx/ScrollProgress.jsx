import { motion, useScroll, useSpring } from 'framer-motion'

/** Thin gradient line at the very top that fills as the visitor reads down the page. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  return (
    <motion.div
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-brand via-sky to-lime"
      aria-hidden="true"
    />
  )
}
