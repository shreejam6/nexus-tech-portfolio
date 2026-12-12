import { useId } from 'react'

/**
 * NexEdge Systems mark: a rounded "n" with the green "spark" dot.
 * Inline so it stays crisp at any size and can be animated.
 */
export function LogoMark({ className = 'h-8 w-8' }) {
  const id = useId()
  return (
    <svg viewBox="0 0 512 512" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="512" y2="512" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4C93FF" />
          <stop offset="1" stopColor="#2F76F0" />
        </linearGradient>
      </defs>
      <rect width="512" height="512" rx="116" fill={`url(#${id})`} />
      <path d="M150 360V262a87.5 87.5 0 0 1 175 0v98" fill="none" stroke="#fff" strokeWidth="74" strokeLinecap="round" />
      <circle cx="380" cy="128" r="40" fill="#8BD64A" />
    </svg>
  )
}

/**
 * Full logo: the mark plus the NexEdge Systems name, set in the site's display font
 * (Manrope) so it stays sharp at any size.
 * variant="wordmark" — icon + name, for the navbar.
 * variant="full"     — icon + name + "We Build, What's next", for the footer.
 */
export default function Logo({ variant = 'wordmark', className = '' }) {
  const full = variant === 'full'
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`} role="img" aria-label="NexEdge Systems">
      <LogoMark className={full ? 'h-14 w-14' : 'h-9 w-9 sm:h-10 sm:w-10'} />
      <span className="flex flex-col font-display leading-none" aria-hidden="true">
        <span className={`whitespace-nowrap tracking-tight ${full ? 'text-[1.75rem]' : 'text-[1.35rem] sm:text-[1.55rem]'}`}>
          <span className="font-extrabold text-white">Nex</span>
          <span className="bg-gradient-to-r from-[#6EACE9] to-[#80C685] bg-clip-text font-extrabold text-transparent">E</span>
          <span className="font-extrabold text-white">dge</span>
          <span className="ml-1.5 font-light text-[#7fb0ff]">systems</span>
        </span>
        {full && <span className="mt-1.5 text-sm font-medium tracking-wide text-slate-400">We Build, What's next</span>}
      </span>
    </span>
  )
}
