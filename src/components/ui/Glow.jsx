/**
 * Soft ambient light. Sections never clip it (no overflow-hidden), so the
 * glow bleeds across section boundaries and hides any sense of a "break".
 */
export default function Glow({ className = '', color = 'bg-brand/15', size = 'h-[560px] w-[560px]' }) {
  return <div className={`pointer-events-none absolute rounded-full blur-[130px] ${color} ${size} ${className}`} aria-hidden="true" />
}
