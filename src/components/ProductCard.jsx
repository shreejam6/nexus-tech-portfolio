import { motion } from 'framer-motion'
import { useState } from 'react'
import Button from './Button'
import Reveal from './ui/Reveal'
import Icon from './icons/Icon'
import CRMMockup from './visuals/CRMMockup'
import { ClipReveal } from './fx/Motion'
import { panel } from './ui/styles'

/**
 * Product showcase with a tabbed screen gallery. Works for any product in
 * data/products.js; products without `screens` show an icon panel until
 * screenshots are added.
 */
export default function ProductCard({ product }) {
  const [screen, setScreen] = useState(product.screens?.[0]?.key)
  return (
    <div id={product.slug} className={`relative grid scroll-mt-28 items-center gap-12 overflow-hidden p-6 sm:p-10 lg:grid-cols-[1fr_1.25fr] lg:gap-14 xl:p-12 ${panel}`}>
      <div className="pointer-events-none absolute -top-40 -right-40 h-[480px] w-[480px] rounded-full bg-brand/20 blur-[100px]" aria-hidden="true" />
      <Reveal className="relative">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-display text-4xl font-extrabold tracking-wide text-white sm:text-5xl">{product.name}</span>
          <span className="rounded-md border border-sky/30 bg-sky/10 px-2 py-0.5 text-xs font-semibold text-sky">{product.category}</span>
        </div>
        <p className="mt-5 font-display text-2xl leading-snug font-semibold text-white">{product.positioning}</p>
        <p className="mt-2 font-display text-lg font-medium text-sky">{product.tagline}</p>

        <ul className="mt-8 grid max-w-xl grid-cols-2 gap-x-6 gap-y-3">
          {product.highlights.map((h) => (
            <li key={h} className="flex items-center gap-2.5 text-[15px] text-slate-200">
              <span className="h-1.5 w-1.5 rounded-full bg-lime shadow-[0_0_8px_rgb(139_214_74/0.8)]" aria-hidden="true" />{h}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button to={`/?enquiry=demo&product=${product.slug}#contact`} arrow>Request a Demo</Button>
          <Button to={`/#${product.slug}-features`} variant="outline">Explore features</Button>
        </div>
      </Reveal>

      <Reveal delay={0.1} className="relative min-w-0">
        {product.screens ? (
          <div className="relative">
            <div className="no-scrollbar -mx-5 mb-4 overflow-x-auto px-5 sm:mx-0 sm:px-0">
              <div role="tablist" aria-label={`${product.name} screens`} className="flex w-max gap-1 rounded-xl border border-edge bg-ink p-1 sm:w-auto sm:flex-wrap">
                {product.screens.map((s) => (
                  <button
                    key={s.key}
                    role="tab"
                    type="button"
                    aria-selected={screen === s.key}
                    onClick={() => setScreen(s.key)}
                    className={`relative isolate rounded-md px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-300 ${screen === s.key ? 'text-ink' : 'text-slate-400 hover:text-white'}`}
                  >
                    {screen === s.key && <motion.span layoutId="crm-screen" transition={{ type: 'spring', stiffness: 380, damping: 34 }} className="absolute inset-0 -z-10 rounded-md bg-mist" aria-hidden="true" />}
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
            <ClipReveal delay={0.15}>
              <CRMMockup screen={screen} />
            </ClipReveal>
          </div>
        ) : (
          <div className="relative flex aspect-[4/3] items-center justify-center rounded-xl border border-white/10 bg-ink-2">
            <Icon name={product.icon} className="h-16 w-16 text-sky" />
          </div>
        )}
      </Reveal>
    </div>
  )
}
