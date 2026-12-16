import { motion } from 'framer-motion'
import { Bot, Inbox, Megaphone, ShoppingCart } from 'lucide-react'
import { InstagramIcon, WhatsAppIcon } from '../icons/SocialIcons'

const ease = [0.16, 1, 0.3, 1]
const frame = 'relative h-44 overflow-hidden rounded-xl border border-white/[0.08] bg-ink/80'

/** A tiny storefront: products pop in and the cart button pulses. */
export function ShopifyVisual() {
  return (
    <div className={frame} aria-hidden="true">
      <div className="flex items-center justify-between border-b border-white/[0.06] px-3 py-2">
        <span className="h-1.5 w-14 rounded-full bg-white/25" />
        <span className="relative text-sky">
          <ShoppingCart className="h-4 w-4" />
          <motion.span
            className="absolute -top-1.5 -right-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-lime text-[8px] font-bold text-ink"
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 1.2 }}
          >
            2
          </motion.span>
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2 p-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <motion.div
            key={i}
            className="rounded-lg border border-white/[0.06] bg-white/[0.03] p-1.5"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.07, ease }}
          >
            <div className={`h-7 rounded-md ${i % 3 === 1 ? 'bg-gradient-to-br from-lime/40 to-sky/30' : 'bg-gradient-to-br from-brand/50 to-sky/30'}`} />
            <div className="mt-1.5 h-1 w-3/4 rounded-full bg-white/20" />
            <div className="mt-1 h-1 w-1/3 rounded-full bg-sky/60" />
          </motion.div>
        ))}
      </div>
    </div>
  )
}

/** Facebook ads, Instagram and WhatsApp feeding one CRM inbox. */
export function MetaVisual() {
  const sources = [
    { y: 26, Icon: Megaphone, label: 'Lead ads' },
    { y: 50, Icon: InstagramIcon, label: 'Instagram' },
    { y: 74, Icon: WhatsAppIcon, label: 'WhatsApp' },
  ]
  return (
    <div className={frame} aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {sources.map((s) => (
          <path key={s.y} d={`M 30 ${s.y} C 50 ${s.y}, 52 50, 70 50`} fill="none" stroke="rgb(57 131 255 / 0.55)" strokeWidth="0.6" className="nexus-flow" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      {sources.map(({ y, Icon, label }, i) => (
        <motion.div
          key={label}
          className="absolute left-3 flex -translate-y-1/2 items-center gap-1.5 rounded-lg border border-white/[0.08] bg-ink-3 px-2 py-1 text-[10px] font-medium text-slate-300"
          style={{ top: `${y}%` }}
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 + i * 0.1, ease }}
        >
          <Icon className="h-3 w-3 text-sky" />{label}
        </motion.div>
      ))}
      <div className="absolute top-1/2 right-[10%] flex -translate-y-1/2 flex-col items-center gap-1">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white shadow-[0_0_26px_rgb(57_131_255/0.7)]">
          <Inbox className="h-5 w-5" />
        </span>
        <span className="text-[10px] font-semibold text-slate-300">Your CRM</span>
      </div>
    </div>
  )
}

/** A short conversation that types itself out. */
export function ChatVisual() {
  const bubble = (delay) => ({
    initial: { opacity: 0, y: 8, scale: 0.96 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport: { once: true },
    transition: { duration: 0.45, delay, ease },
  })
  return (
    <div className={`${frame} flex flex-col gap-2 p-3`} aria-hidden="true">
      <motion.div {...bubble(0.2)} className="ml-auto max-w-[70%] rounded-2xl rounded-br-sm bg-brand px-3 py-1.5 text-[10.5px] text-white">
        Do you have 2-bedroom units?
      </motion.div>
      <motion.div {...bubble(0.7)} className="flex max-w-[80%] items-end gap-1.5">
        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky/20 text-sky"><Bot className="h-3 w-3" /></span>
        <span className="rounded-2xl rounded-bl-sm border border-white/[0.08] bg-ink-3 px-3 py-1.5 text-[10.5px] text-slate-200">
          Yes — here are the options. Would you like a site visit?
        </span>
      </motion.div>
      <motion.div {...bubble(1.2)} className="ml-auto max-w-[60%] rounded-2xl rounded-br-sm bg-brand px-3 py-1.5 text-[10.5px] text-white">
        Saturday works for me.
      </motion.div>
      <motion.div {...bubble(1.6)} className="flex items-center gap-1.5">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sky/20 text-sky"><Bot className="h-3 w-3" /></span>
        <span className="flex gap-1 rounded-2xl border border-white/[0.08] bg-ink-3 px-3 py-2">
          {[0, 1, 2].map((d) => (
            <motion.i key={d} className="h-1.5 w-1.5 rounded-full bg-slate-400" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: d * 0.2 }} />
          ))}
        </span>
      </motion.div>
    </div>
  )
}

