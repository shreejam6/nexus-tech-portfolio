import { useEffect, useRef } from 'react'

/**
 * The living backdrop behind the whole single page:
 *  - slow aurora light in Brand / Electric Blue with a hint of Innovation Green
 *  - a "nexus" constellation: drifting nodes that link up, react to the cursor
 *    and drift with a gentle parallax as the page scrolls
 *  - a soft spotlight that follows the cursor
 * It is fixed behind content, ignores pointer events, pauses in hidden tabs and
 * renders a single still frame when the visitor prefers reduced motion.
 */
export default function BackgroundFX() {
  const canvasRef = useRef(null)
  const spotRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const LINK = 140
    const MOUSE_LINK = 190
    let w = 0, h = 0, nodes = [], raf = 0
    const mouse = { x: -9999, y: -9999 }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(90, Math.max(26, (w * h) / 17000)))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        r: Math.random() * 1.2 + 0.6,
        depth: Math.random() * 0.6 + 0.4, // parallax depth
        green: Math.random() < 0.09,
        phase: Math.random() * Math.PI * 2,
      }))
    }

    const draw = (t = 0) => {
      ctx.clearRect(0, 0, w, h)
      const scroll = window.scrollY
      const span = h + 40
      const pts = nodes.map((n) => {
        if (!reduced) {
          n.x += n.vx
          n.y += n.vy
          if (n.x < -20) n.x = w + 20
          if (n.x > w + 20) n.x = -20
          // Gentle pull towards the cursor so the network feels alive.
          const dx = mouse.x - n.x, dy = mouse.y - n.y
          const d2 = dx * dx + dy * dy
          if (d2 < MOUSE_LINK * MOUSE_LINK && d2 > 1) {
            n.x += dx * 0.0025
            n.y += dy * 0.0025
          }
        }
        const y = ((((n.y - scroll * 0.18 * n.depth + 20) % span) + span) % span) - 20
        return { n, x: n.x, y }
      })

      // Links between neighbouring nodes
      ctx.lineWidth = 1
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i]
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j]
          const dx = a.x - b.x, dy = a.y - b.y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < LINK) {
            ctx.strokeStyle = `rgba(57, 131, 255, ${(1 - d / LINK) * 0.12})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
        // Links to the cursor
        const mx = a.x - mouse.x, my = a.y - mouse.y
        const md = Math.sqrt(mx * mx + my * my)
        if (md < MOUSE_LINK) {
          ctx.strokeStyle = `rgba(57, 131, 255, ${(1 - md / MOUSE_LINK) * 0.38})`
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(mouse.x, mouse.y)
          ctx.stroke()
        }
      }

      // Nodes
      for (const { n, x, y } of pts) {
        const twinkle = reduced ? 1 : 0.65 + Math.sin(t / 900 + n.phase) * 0.35
        ctx.beginPath()
        ctx.arc(x, y, n.green ? n.r + 0.5 : n.r, 0, Math.PI * 2)
        ctx.fillStyle = n.green ? `rgba(139, 214, 74, ${0.75 * twinkle})` : `rgba(166, 179, 200, ${0.45 * twinkle})`
        if (n.green) {
          ctx.shadowColor = 'rgba(139, 214, 74, 0.8)'
          ctx.shadowBlur = 8
        }
        ctx.fill()
        ctx.shadowBlur = 0
      }
    }

    const loop = (t) => {
      draw(t)
      raf = requestAnimationFrame(loop)
    }
    const start = () => {
      cancelAnimationFrame(raf)
      if (reduced) draw()
      else raf = requestAnimationFrame(loop)
    }

    let spotRaf = 0
    const onMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      if (!spotRaf) {
        spotRaf = requestAnimationFrame(() => {
          spotRaf = 0
          spotRef.current?.style.setProperty('--mx', `${mouse.x}px`)
          spotRef.current?.style.setProperty('--my', `${mouse.y}px`)
          spotRef.current?.style.setProperty('opacity', '1')
        })
      }
      if (reduced) draw()
    }
    const onLeave = () => {
      mouse.x = mouse.y = -9999
      spotRef.current?.style.setProperty('opacity', '0')
    }
    const onVisibility = () => (document.hidden ? cancelAnimationFrame(raf) : start())
    const onScroll = () => reduced && draw()

    resize()
    start()
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)
    if (reduced) window.addEventListener('scroll', onScroll, { passive: true })
    if (finePointer) {
      window.addEventListener('pointermove', onMove, { passive: true })
      document.documentElement.addEventListener('mouseleave', onLeave)
    }
    return () => {
      cancelAnimationFrame(raf)
      cancelAnimationFrame(spotRaf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="fx-aurora fx-aurora-1" />
      <div className="fx-aurora fx-aurora-2" />
      <div className="fx-aurora fx-aurora-3" />
      <canvas ref={canvasRef} className="absolute inset-0" />
      <div ref={spotRef} className="fx-spotlight" />
      <div className="fx-vignette" />
    </div>
  )
}
