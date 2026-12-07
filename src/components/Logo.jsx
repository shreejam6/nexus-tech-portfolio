/**
 * Nexus Tech mark: an "N" drawn as a connection between two nodes —
 * the point where systems, ideas and businesses meet.
 */
export function LogoMark({ className = 'h-8 w-8' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="nx-mark" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3983FF" />
          <stop offset="1" stopColor="#1047B8" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill="url(#nx-mark)" />
      <path d="M10 22.5V9.5l12 13V9.5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="10" cy="9.5" r="2.4" fill="#fff" />
      <circle cx="22" cy="22.5" r="2.4" fill="#C7DCFF" />
    </svg>
  )
}

export default function Logo({ tone = 'light', className = '' }) {
  const text = tone === 'light' ? 'text-white' : 'text-ink'
  const sub = tone === 'light' ? 'text-sky' : 'text-brand'
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className={`font-display text-[17px] font-extrabold tracking-[0.04em] ${text}`}>
        NEXUS<span className={`ml-1.5 font-semibold ${sub}`}>TECH</span>
      </span>
    </span>
  )
}
