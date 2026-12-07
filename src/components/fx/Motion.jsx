import { useRef } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1]
const fine = () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches

/**
 * Headline that rises word by word from behind a mask when it scrolls into view.
 * Screen readers get the plain sentence.
 */
export function SplitText({ text, as = 'span', className = '', delay = 0, stagger = 0.045 }) {
  const Tag = motion[as] ?? motion.span
  const words = String(text).split(' ')
  return (
    <Tag
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom" aria-hidden="true">
          <motion.span
            className="inline-block will-change-transform"
            variants={{ hidden: { y: '105%', opacity: 0 }, show: { y: '0%', opacity: 1, transition: { duration: 0.85, ease } } }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  )
}

/** Parent that reveals its <StaggerItem> children one after another. */
export function Stagger({ as = 'div', className = '', stagger = 0.08, delay = 0, children, ...props }) {
  const Tag = motion[as] ?? motion.div
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
      {...props}
    >
      {children}
    </Tag>
  )
}

export function StaggerItem({ as = 'div', className = '', y = 26, children, ...props }) {
  const Tag = motion[as] ?? motion.div
  return (
    <Tag
      className={className}
      variants={{
        hidden: { opacity: 0, y, scale: 0.98 },
        show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease } },
      }}
      {...props}
    >
      {children}
    </Tag>
  )
}

/** Statement whose words light up one by one as the visitor scrolls through it. */
export function ScrollHighlight({ text, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <Word key={`${w}-${i}`} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  )
}

function Word({ progress, range, children }) {
  const opacity = useTransform(progress, range, [0.18, 1])
  return (
    <span className="relative inline-block" aria-hidden="true">
      <motion.span style={{ opacity }}>{children}</motion.span>&nbsp;
    </span>
  )
}

/** Card that tilts gently in 3D towards the cursor. */
export function Tilt({ as = 'div', className = '', max = 6, children, ...props }) {
  const Tag = motion[as] ?? motion.div
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-max, max]), { stiffness: 200, damping: 20 })
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [max, -max]), { stiffness: 200, damping: 20 })
  const onMove = (e) => {
    if (e.pointerType !== 'mouse' || !fine()) return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width - 0.5)
    y.set((e.clientY - r.top) / r.height - 0.5)
  }
  const reset = () => { x.set(0); y.set(0) }
  return (
    <Tag
      className={className}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      {...props}
    >
      {children}
    </Tag>
  )
}

/** Wipes content in from the bottom edge, like a screen powering on. */
export function ClipReveal({ className = '', delay = 0, children }) {
  return (
    <motion.div
      className={className}
      initial={{ clipPath: 'inset(100% 0% 0% 0% round 16px)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 16px)', opacity: 1 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.1, delay, ease }}
    >
      {children}
    </motion.div>
  )
}
