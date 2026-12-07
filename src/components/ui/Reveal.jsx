import { motion } from 'framer-motion'

/** Fade, rise and un-blur on first scroll into view. Honors reduced motion via <MotionConfig>. */
export default function Reveal({ as = 'div', delay = 0, y = 18, className = '', children, ...props }) {
  const Cmp = motion[as] ?? motion.div
  return (
    <Cmp
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(4px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
      {...props}
    >
      {children}
    </Cmp>
  )
}
