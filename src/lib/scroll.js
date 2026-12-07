/**
 * One place for programmatic scrolling. When Lenis smooth scrolling is active
 * it drives the scroll; otherwise the browser's native smooth scroll is used.
 */
let lenis = null

export const setLenis = (instance) => { lenis = instance }

export function scrollToElement(el, { instant = false } = {}) {
  if (!el) return
  if (lenis) {
    // Lenis already honours the page's scroll-padding-top and each element's scroll-margin-top.
    lenis.scrollTo(el, { duration: instant ? 0 : 1.3, immediate: instant })
  } else {
    el.scrollIntoView({ behavior: instant ? 'instant' : 'smooth', block: 'start' })
  }
}

export function scrollToTop({ instant = true } = {}) {
  if (lenis) lenis.scrollTo(0, { immediate: instant })
  else window.scrollTo({ top: 0, left: 0, behavior: instant ? 'instant' : 'smooth' })
}

/** Pause smooth scrolling while a dialog or full-screen menu is open. */
export const lockScroll = () => lenis?.stop()
export const unlockScroll = () => lenis?.start()
