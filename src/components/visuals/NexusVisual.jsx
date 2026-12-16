import { motion } from 'framer-motion'
import { LogoMark } from '../Logo'
import Icon from '../icons/Icon'

/**
 * Hero visual: a "nexus" — business capabilities converging on one hub,
 * with data flowing along the connections.
 * Coordinates are in a 0–100 space shared by the SVG and the HTML nodes.
 */
const HUB = { x: 50, y: 50 }
const nodes = [
  { id: 'crm', label: 'CRM', icon: 'UsersRound', x: 20, y: 20, c: [30, 40] },
  { id: 'auto', label: 'Automation', icon: 'Workflow', x: 80, y: 16, c: [66, 30] },
  { id: 'api', label: 'APIs', icon: 'Cable', x: 92, y: 56, c: [74, 50] },
  { id: 'data', label: 'Analytics', icon: 'ChartColumnBig', x: 74, y: 88, c: [66, 70] },
  { id: 'web', label: 'Web & Mobile', icon: 'AppWindow', x: 22, y: 84, c: [34, 66] },
  { id: 'soft', label: 'Software', icon: 'CodeXml', x: 7, y: 51, c: [26, 52] },
]
const links = [['crm', 'auto'], ['api', 'data'], ['web', 'soft'], ['soft', 'crm']]
const byId = Object.fromEntries(nodes.map((n) => [n.id, n]))

const pathFor = (n) => `M ${n.x} ${n.y} Q ${n.c[0]} ${n.c[1]} ${HUB.x} ${HUB.y}`

export default function NexusVisual({ className = '' }) {
  return (
    <div className={`relative aspect-square w-full select-none ${className}`} aria-hidden="true">
      {/* glow */}
      <div className="nexus-breathe absolute top-1/2 left-1/2 h-[46%] w-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/30 blur-[60px]" />

      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <linearGradient id="nx-line" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#3983FF" stopOpacity="0.15" />
            <stop offset="1" stopColor="#3983FF" stopOpacity="0.7" />
          </linearGradient>
          <radialGradient id="nx-core" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#1556DB" stopOpacity="0.35" />
            <stop offset="1" stopColor="#1556DB" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* orbits */}
        <circle cx="50" cy="50" r="46" fill="none" stroke="rgb(255 255 255 / 0.06)" strokeWidth="0.2" />
        <g className="nexus-spin">
          <circle cx="50" cy="50" r="34" fill="none" stroke="rgb(57 131 255 / 0.22)" strokeWidth="0.25" strokeDasharray="0.6 2.2" />
          <circle cx="50" cy="16" r="0.9" fill="#3983FF" />
        </g>
        <g className="nexus-spin-rev">
          <circle cx="50" cy="50" r="22" fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth="0.25" strokeDasharray="4 3" />
          <circle cx="72" cy="50" r="0.7" fill="#fff" />
        </g>
        <circle cx="50" cy="50" r="16" fill="url(#nx-core)" />

        {/* secondary mesh links */}
        {links.map(([a, b]) => (
          <line key={a + b} x1={byId[a].x} y1={byId[a].y} x2={byId[b].x} y2={byId[b].y} stroke="rgb(255 255 255 / 0.07)" strokeWidth="0.2" />
        ))}

        {/* primary connections */}
        {nodes.map((n, i) => (
          <g key={n.id}>
            <motion.path
              d={pathFor(n)}
              fill="none"
              stroke="url(#nx-line)"
              strokeWidth="0.35"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.4, delay: 0.3 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            />
            <path d={pathFor(n)} fill="none" stroke="#8DB8FF" strokeWidth="0.4" strokeLinecap="round" className="nexus-flow" opacity="0.55" />
            <circle r="0.75" fill="#C7DCFF" className="nexus-pulse">
              <animateMotion dur={`${3.2 + (i % 3) * 0.8}s`} begin={`${i * 0.5}s`} repeatCount="indefinite" path={pathFor(n)} />
            </circle>
          </g>
        ))}
      </svg>

      {/* hub */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-1/2 left-1/2 flex h-[22%] w-[22%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[22%] border border-white/15 bg-ink-2/90 shadow-[0_0_0_8px_rgb(21_86_219/0.08),0_20px_60px_-10px_rgb(21_86_219/0.6)] backdrop-blur"
      >
        <LogoMark className="h-[52%] w-[52%]" />
      </motion.div>

      {/* capability nodes */}
      {nodes.map((n, i) => (
        <motion.div
          key={n.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
        >
          <div className="flex items-center gap-2 rounded-lg border border-white/12 bg-ink-2/85 py-1.5 pr-3 pl-1.5 shadow-lg shadow-black/30 backdrop-blur-md sm:gap-2.5 sm:py-2 sm:pl-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-brand/20 text-sky sm:h-7 sm:w-7">
              <Icon name={n.icon} className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </span>
            <span className="text-[11px] font-medium whitespace-nowrap text-slate-200 sm:text-[13px]">{n.label}</span>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
