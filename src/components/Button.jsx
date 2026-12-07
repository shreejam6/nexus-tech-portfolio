import AnchorLink from './AnchorLink'
import { ArrowRight } from 'lucide-react'

const base =
  'group relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg font-display font-semibold tracking-tight transition-[background-color,border-color,color,box-shadow,transform,translate] duration-300 ease-out active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60 select-none'

const variants = {
  primary:
    'fx-sheen bg-brand text-white shadow-[0_1px_0_rgb(255_255_255/0.18)_inset,0_10px_30px_-10px_rgb(21_86_219/0.8)] hover:bg-sky hover:shadow-[0_1px_0_rgb(255_255_255/0.25)_inset,0_14px_38px_-10px_rgb(57_131_255/0.85)]',
  light: 'fx-sheen bg-white text-ink hover:bg-mist',
  dark: 'bg-ink-2 text-white hover:bg-ink-3',
  outlineDark: 'border border-edge bg-white/[0.03] text-white backdrop-blur-sm hover:border-sky/60 hover:bg-sky/[0.08]',
  outline: 'border border-edge bg-white/[0.03] text-white backdrop-blur-sm hover:border-sky/60 hover:bg-sky/[0.08]',
  ghost: 'text-sky hover:text-white px-0! overflow-visible',
}

const sizes = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-[15px]',
  lg: 'h-13 px-7 text-base',
}

const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches
const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Press ripple that grows from the exact point of contact. */
function spawnRipple(e) {
  if (reducedMotion()) return
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const size = Math.max(r.width, r.height) * 2.2
  const dot = document.createElement('span')
  dot.className = 'fx-ripple'
  dot.style.width = dot.style.height = `${size}px`
  dot.style.left = `${e.clientX - r.left - size / 2}px`
  dot.style.top = `${e.clientY - r.top - size / 2}px`
  el.appendChild(dot)
  dot.addEventListener('animationend', () => dot.remove(), { once: true })
}

/**
 * Renders a router link for internal paths, <a> for external/mailto/tel,
 * and <button> otherwise. Large buttons are gently magnetic on desktop.
 */
export default function Button({ to, href, variant = 'primary', size = 'md', arrow = false, icon: IconCmp, className = '', children, onPointerDown, onPointerMove, onPointerLeave, ...props }) {
  const magnetic = size === 'lg' && variant !== 'ghost'
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  const handlers = {
    onPointerDown: (e) => { if (variant !== 'ghost') spawnRipple(e); onPointerDown?.(e) },
    onPointerMove: (e) => {
      if (magnetic && e.pointerType === 'mouse' && finePointer() && !reducedMotion()) {
        const r = e.currentTarget.getBoundingClientRect()
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.18
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.3
        e.currentTarget.style.translate = `${Math.max(-8, Math.min(8, dx))}px ${Math.max(-6, Math.min(6, dy))}px`
      }
      onPointerMove?.(e)
    },
    onPointerLeave: (e) => { e.currentTarget.style.translate = ''; onPointerLeave?.(e) },
  }

  const content = (
    <>
      {IconCmp && <IconCmp className="relative h-4 w-4 shrink-0" aria-hidden="true" />}
      <span className="relative">{children}</span>
      {arrow && <ArrowRight className="relative h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />}
    </>
  )
  const common = { className: cls, ...handlers, ...props }
  if (to) return <AnchorLink to={to} {...common}>{content}</AnchorLink>
  if (href) {
    const external = /^https?:/.test(href)
    return (
      <a href={href} {...common} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {content}
      </a>
    )
  }
  return <button type="button" {...common}>{content}</button>
}
