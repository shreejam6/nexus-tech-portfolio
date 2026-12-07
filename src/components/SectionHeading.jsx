import Reveal from './ui/Reveal'
import { SplitText } from './fx/Motion'

/**
 * Consistent section opener: a small labelled chip, a large headline that
 * rises word by word, and one short supporting sentence.
 */
export default function SectionHeading({ eyebrow, title, description, align = 'left', as = 'h2', className = '', children }) {
  const center = align === 'center'
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow && (
        <Reveal y={10}>
          <p className="eyebrow inline-flex items-center gap-2.5 rounded-full border border-edge bg-ink-2/80 py-1.5 pr-3.5 pl-2.5 text-[11px] text-sky">
            <span className="h-1.5 w-1.5 rounded-full bg-lime shadow-[0_0_10px_rgb(139_214_74/0.9)]" aria-hidden="true" />
            {eyebrow}
          </p>
        </Reveal>
      )}
      <SplitText
        as={as}
        text={title}
        className="mt-6 block text-[2rem] leading-[1.08] font-bold tracking-tight text-white sm:text-[2.6rem] lg:text-[3.1rem]"
      />
      {description && (
        <Reveal delay={0.15}>
          <p className={`mt-5 text-base leading-relaxed text-slate-300 sm:text-[1.15rem] ${center ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}>{description}</p>
        </Reveal>
      )}
      {children}
    </div>
  )
}
