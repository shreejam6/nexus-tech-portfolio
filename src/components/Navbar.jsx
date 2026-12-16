import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import Logo from './Logo'
import Button from './Button'
import AnchorLink from './AnchorLink'
import Icon from './icons/Icon'
import { mainNav, secondaryNav } from '../data/navigation'
import { services } from '../data/services'
import { industries } from '../data/industries'
import { productSolutions, products } from '../data/products'
import { lockScroll, unlockScroll } from '../lib/scroll'

/* ---------- Dropdown panels (data-driven, all link to in-page sections) ---------- */
function ServicesMenu({ onNavigate }) {
  return (
    <div className="grid w-[min(92vw,720px)] grid-cols-[1fr_220px]">
      <div className="grid grid-cols-2 gap-1 p-3">
        {services.map((s) => (
          <AnchorLink key={s.slug} to={`/#service-${s.slug}`} onClick={onNavigate} className="group flex gap-3 rounded-lg p-2.5 transition-colors hover:bg-white/[0.05]">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/[0.03] text-sky group-hover:border-brand/50">
              <Icon name={s.icon} className="h-4 w-4" />
            </span>
            <span className="text-[13px] leading-snug font-medium text-slate-200 group-hover:text-white">{s.title}</span>
          </AnchorLink>
        ))}
      </div>
      <div className="flex flex-col justify-between border-l border-white/8 bg-white/[0.02] p-5">
        <div>
          <p className="eyebrow text-sky">Services</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">Ten disciplines, one goal: technology that solves real business problems.</p>
        </div>
        <AnchorLink to="/#services" onClick={onNavigate} className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
          All services <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </AnchorLink>
      </div>
    </div>
  )
}

function SolutionsMenu({ onNavigate }) {
  return (
    <div className="w-[min(92vw,420px)] p-3">
      {industries.map((i) => (
        <AnchorLink key={i.slug} to={`/#solution-${i.slug}`} onClick={onNavigate} className="group flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-white/[0.05]">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/[0.03] text-sky">
            <Icon name={i.icon} className="h-4 w-4" />
          </span>
          <span>
            <span className="block text-[13px] font-semibold text-white">{i.title}</span>
            <span className="mt-0.5 block text-xs leading-snug text-slate-400">{i.short}</span>
          </span>
        </AnchorLink>
      ))}
    </div>
  )
}

function ProductsMenu({ onNavigate }) {
  return (
    <div className="w-[min(92vw,380px)] p-3">
      {products.map((p) => (
        <AnchorLink key={p.slug} to={`/#${p.slug}`} onClick={onNavigate} className="group block rounded-lg border border-white/8 bg-gradient-to-br from-brand/15 to-transparent p-4 transition-colors hover:border-brand/40">
          <span className="flex items-center justify-between">
            <span className="font-display text-base font-extrabold tracking-wide text-white">{p.name}</span>
            <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-white" />
          </span>
          <span className="mt-0.5 block text-xs font-medium text-sky">{p.category}</span>
          <span className="mt-2 block text-[13px] leading-snug text-slate-400">{p.tagline}</span>
        </AnchorLink>
      ))}
      <ul className="mt-2 space-y-0.5">
        {productSolutions.map((s) => (
          <li key={s.slug}>
            <AnchorLink to={`/#product-${s.slug}`} onClick={onNavigate} className="group flex items-center gap-3 rounded-lg px-2.5 py-2 transition-colors hover:bg-white/[0.05]">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-brand/15 text-sky group-hover:bg-brand group-hover:text-white"><Icon name={s.icon} className="h-4 w-4" /></span>
              <span className="text-sm font-medium text-slate-200 group-hover:text-white">{s.name}</span>
            </AnchorLink>
          </li>
        ))}
      </ul>
      <AnchorLink to="/?enquiry=demo#contact" onClick={onNavigate} className="group mt-1 flex items-center gap-1.5 border-t border-white/8 px-2.5 pt-3 pb-1 text-sm font-semibold text-white">
        Request a demo <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </AnchorLink>
    </div>
  )
}

const menus = { services: ServicesMenu, solutions: SolutionsMenu, products: ProductsMenu }

/** Which section is currently in the middle of the viewport (homepage only). */
function useActiveSection(enabled) {
  const [active, setActive] = useState('top')
  useEffect(() => {
    if (!enabled) return
    const ids = [...mainNav.map((n) => n.id), ...secondaryNav.map((n) => n.id), 'why-us']
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [enabled])
  return enabled ? active : null
}

/* ---------- Navbar ---------- */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [openMenu, setOpenMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSection, setMobileSection] = useState(null)
  const closeTimer = useRef(null)
  const navRef = useRef(null)
  const { pathname } = useLocation()
  const activeSection = useActiveSection(pathname === '/')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Escape + outside click
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpenMenu(null)
        setMobileOpen(false)
      }
    }
    const onClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenMenu(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [])

  // Lock page scroll behind mobile menu
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    if (mobileOpen) lockScroll()
    else unlockScroll()
    return () => { document.body.style.overflow = ''; unlockScroll() }
  }, [mobileOpen])

  const closeAll = () => {
    setOpenMenu(null)
    setMobileOpen(false)
  }
  const enter = (key) => {
    clearTimeout(closeTimer.current)
    setOpenMenu(key)
  }
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 140)
  }
  const isActive = (id) => activeSection === id || (id === 'about' && activeSection === 'why-us')
  const solid = scrolled || mobileOpen

  return (
    <header
      ref={navRef}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? 'bg-ink/80 shadow-[0_1px_0_rgb(255_255_255/0.06)] backdrop-blur-xl' : 'bg-transparent'}`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <nav className="container-x flex h-[72px] items-center justify-between gap-6" aria-label="Main">
        <AnchorLink to="/#top" onClick={closeAll} aria-label="NexEdge Systems — home" className="shrink-0">
          <Logo />
        </AnchorLink>

        {/* Desktop */}
        <ul className="hidden items-center gap-0.5 lg:flex">
          {mainNav.map((item) => {
            const Panel = item.menu && menus[item.menu]
            const active = isActive(item.id)
            return (
              <li key={item.id} className="relative" onMouseEnter={() => Panel && enter(item.menu)} onMouseLeave={() => Panel && leave()}>
                <div className="flex items-center">
                  <AnchorLink
                    to={`/#${item.id}`}
                    onClick={closeAll}
                    aria-current={active ? 'location' : undefined}
                    className={`rounded-md px-3 py-2 text-[14px] font-medium transition-colors duration-300 hover:bg-white/[0.04] ${active ? 'text-white' : 'text-slate-400 hover:text-white'}`}
                  >
                    {item.label}
                  </AnchorLink>
                  {Panel && (
                    <button
                      type="button"
                      aria-label={`Show ${item.label} menu`}
                      aria-expanded={openMenu === item.menu}
                      aria-haspopup="true"
                      onClick={() => setOpenMenu(openMenu === item.menu ? null : item.menu)}
                      className="-ml-2 rounded p-1 text-slate-500 hover:text-white"
                    >
                      <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${openMenu === item.menu ? 'rotate-180' : ''}`} />
                    </button>
                  )}
                </div>
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    className="absolute inset-x-3 -bottom-[17px] h-[2px] rounded-full bg-gradient-to-r from-aqua to-mint shadow-[0_0_12px_rgb(110_172_233/0.8)]"
                    aria-hidden="true"
                  />
                )}
                <AnimatePresence>
                  {Panel && openMenu === item.menu && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.18 }}
                      className={`absolute top-full pt-4 ${item.menu === 'services' ? 'left-1/2 -translate-x-[40%]' : 'left-0'}`}
                    >
                      <div className="overflow-hidden rounded-xl border border-white/10 bg-ink-2 shadow-2xl shadow-black/60">
                        <Panel onNavigate={closeAll} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2">
          <span className="hidden sm:block">
            <AnchorLink to="/#contact" onClick={closeAll} className="group inline-flex items-center">
              <span className="inline-flex h-10 items-center rounded-full bg-brand px-5 font-display text-sm font-semibold text-white transition-colors group-hover:bg-sky">Let&apos;s Talk</span>
              <span className="-ml-1 inline-flex h-10 w-10 items-center justify-center rounded-full bg-mint text-ink transition-transform duration-300 group-hover:rotate-45" aria-hidden="true"><ArrowUpRight className="h-4 w-4" strokeWidth={2.2} /></span>
            </AnchorLink>
          </span>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 text-white lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100dvh - 72px)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent className="overflow-y-auto bg-ink lg:hidden"
          >
            <div className="container-x flex min-h-full flex-col py-6">
              <ul className="divide-y divide-white/8">
                {mainNav.map((item, idx) => {
                  const sub =
                    item.menu === 'services' ? services.map((s) => ({ label: s.title, to: `/#service-${s.slug}` }))
                    : item.menu === 'solutions' ? industries.map((i) => ({ label: i.title, to: `/#solution-${i.slug}` }))
                    : item.menu === 'products' ? [...products.map((p) => ({ label: `${p.name} — ${p.category}`, to: `/#${p.slug}` })), ...productSolutions.map((x) => ({ label: x.name, to: `/#product-${x.slug}` })), { label: 'Request a demo', to: '/?enquiry=demo#contact' }]
                    : null
                  const expanded = mobileSection === item.menu
                  return (
                    <motion.li key={item.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * idx }}>
                      <div className="flex items-center justify-between">
                        <AnchorLink to={`/#${item.id}`} onClick={closeAll} className={`block flex-1 py-4 font-display text-xl font-semibold ${isActive(item.id) ? 'text-white' : 'text-slate-300'}`}>
                          {item.label}
                        </AnchorLink>
                        {sub && (
                          <button
                            type="button"
                            className="flex h-11 w-11 items-center justify-center text-slate-400"
                            aria-label={`${expanded ? 'Hide' : 'Show'} ${item.label} links`}
                            aria-expanded={expanded}
                            onClick={() => setMobileSection(expanded ? null : item.menu)}
                          >
                            <ChevronDown className={`h-5 w-5 transition-transform ${expanded ? 'rotate-180' : ''}`} />
                          </button>
                        )}
                      </div>
                      <AnimatePresence initial={false}>
                        {sub && expanded && (
                          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                            {sub.map((s) => (
                              <li key={s.to}>
                                <AnchorLink to={s.to} onClick={closeAll} className="block py-2.5 pl-4 text-[15px] text-slate-400 hover:text-white">{s.label}</AnchorLink>
                              </li>
                            ))}
                            <li className="h-3" />
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </motion.li>
                  )
                })}
              </ul>
              <div className="mt-6 flex gap-6 text-slate-400">
                {secondaryNav.map((l) => <AnchorLink key={l.id} to={`/#${l.id}`} onClick={closeAll} className="py-2 hover:text-white">{l.label}</AnchorLink>)}
              </div>
              <div className="mt-auto pt-8">
                <Button to="/#contact" size="lg" className="w-full" arrow onClick={closeAll}>Let&apos;s Discuss Your Project</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
