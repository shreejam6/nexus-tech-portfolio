import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { setLenis } from '../../lib/scroll'

/**
 * Inertia-based smooth scrolling for mouse wheels and trackpads.
 * Touch devices keep native scrolling; reduced-motion visitors get no smoothing.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ autoRaf: true, lerp: 0.09, wheelMultiplier: 1, anchors: false })
    setLenis(lenis)
    return () => {
      setLenis(null)
      lenis.destroy()
    }
  }, [])
  return null
}
