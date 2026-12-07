import { useEffect, useRef, useState } from 'react'

const canUseCustomCursor = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

const INTERACTIVE = 'a, button, [role="button"], [role="tab"], label, summary, select'
const TEXT = 'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]), textarea, [contenteditable="true"]'

/**
 * Precision cursor for mouse / trackpad users:
 *  - a dot that tracks the pointer 1:1 (no lag) and a ring that glides after it
 *  - the ring opens up over anything clickable and steps aside over text fields
 *  - a press squeezes the ring; every click sends out a soft pulse
 *  - also feeds the cursor position to `.fx-spot` cards for their hover glow
 * Touch devices and reduced-motion visitors keep the normal system cursor.
 */
export default function CursorFX() {
  const [enabled] = useState(canUseCustomCursor)
  const rootRef = useRef(null)
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    if (!enabled) return
    const root = rootRef.current
    const html = document.documentElement
    html.classList.add('has-fx-cursor')

    let mx = -100, my = -100, rx = -100, ry = -100, raf = 0, shown = false, state = ''

    const setState = (next) => {
      if (next !== state) {
        state = next
        root.dataset.state = next
      }
    }

    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return
      mx = e.clientX
      my = e.clientY
      if (!shown) {
        shown = true
        rx = mx
        ry = my
        root.dataset.visible = 'true'
      }
      dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`

      const target = e.target instanceof Element ? e.target : null
      if (!target) return
      setState(target.closest(TEXT) ? 'text' : target.closest(INTERACTIVE) ? 'link' : '')

      const spot = target.closest('.fx-spot')
      if (spot) {
        const r = spot.getBoundingClientRect()
        spot.style.setProperty('--x', `${mx - r.left}px`)
        spot.style.setProperty('--y', `${my - r.top}px`)
      }
    }

    const loop = () => {
      rx += (mx - rx) * 0.2
      ry += (my - ry) * 0.2
      ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      raf = requestAnimationFrame(loop)
    }

    const onDown = () => { root.dataset.down = 'true' }
    const onUp = () => { delete root.dataset.down }
    const onClick = (e) => {
      if (e.detail === 0) return // keyboard "click"
      const pulse = document.createElement('span')
      pulse.className = 'fx-click'
      pulse.style.left = `${e.clientX}px`
      pulse.style.top = `${e.clientY}px`
      document.body.appendChild(pulse)
      pulse.addEventListener('animationend', () => pulse.remove(), { once: true })
    }
    const onLeave = () => {
      shown = false
      delete root.dataset.visible
    }

    raf = requestAnimationFrame(loop)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    window.addEventListener('click', onClick, { passive: true })
    html.addEventListener('mouseleave', onLeave)
    window.addEventListener('blur', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      html.classList.remove('has-fx-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('click', onClick)
      html.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('blur', onLeave)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <div ref={rootRef} className="fx-cursor" aria-hidden="true">
      <div ref={ringRef} className="fx-cursor-ring"><span /></div>
      <div ref={dotRef} className="fx-cursor-dot"><span /></div>
    </div>
  )
}
