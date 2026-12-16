import { motion } from 'framer-motion'
import Contact from '../Contact'
import Reveal from '../../components/ui/Reveal'
import { Eyebrow } from '../../components/v2/Kit'
import { scrollToElement } from '../../lib/scroll'

/** Giant "let's build what's next" statement with a round button that jumps to the form. */
function BigCTA() {
  return (
    <div className="relative text-center">
      <Eyebrow center>Let&apos;s Collaborate</Eyebrow>
      <div className="relative mt-6">
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[15vw] leading-[0.9] font-extrabold tracking-tighter text-white uppercase select-none sm:text-[12vw] xl:text-[10.5rem]"
          aria-hidden="true"
        >
          Let&apos;s Build<br /><span className="text-brand-grad">What&apos;s Next</span>
        </motion.p>
        <h2 className="sr-only">Let&apos;s build what&apos;s next. Contact NexEdge Systems.</h2>
        <button
          type="button"
          onClick={() => scrollToElement(document.getElementById('contact-form'))}
          className="absolute top-1/2 left-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand font-display text-sm font-bold text-white shadow-[0_0_60px_rgb(21_86_219/0.6)] transition-transform duration-300 hover:scale-110 sm:h-36 sm:w-36 sm:text-base"
        >
          Get in Touch
        </button>
      </div>
      <Reveal className="mx-auto mt-12 max-w-xl">
        <p className="text-[1.05rem] leading-relaxed text-slate-300">
          Tell us a little about your business and what you need. We&apos;ll come back with a clear next step.
        </p>
      </Reveal>
      <span id="contact-form" className="block scroll-mt-28" aria-hidden="true" />
    </div>
  )
}

export function ContactBlock() {
  return <Contact intro={<BigCTA />} />
}
