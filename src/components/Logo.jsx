import { useId } from 'react'

/**
 * Nexus Tech mark: a rounded "n" with the green "spark" dot.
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
 * Full logo (vector, text converted to shapes, so it renders identically everywhere).
 * variant="wordmark" — icon + name, for the navbar.
 * variant="full"     — icon + name + "Smart tech. Simply built.", for the footer.
 */
export default function Logo({ variant = 'wordmark', className = '' }) {
  const full = variant === 'full'
  return (
    <img
      src={full ? '/logo/nexus-tech-logo-dark.svg' : '/logo/nexus-tech-logo-dark-wordmark.svg'}
      alt="Nexus Tech"
      width={full ? 2000 : 2378}
      height={512}
      className={`${full ? 'h-14' : 'h-10'} w-auto select-none ${className}`}
      draggable="false"
    />
  )
}
