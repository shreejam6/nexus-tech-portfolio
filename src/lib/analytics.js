import { config } from '../config'

/**
 * Analytics placeholders. Nothing loads unless an ID is configured in .env.
 * NOTE: before enabling in production, add a cookie-consent mechanism where
 * required by the privacy laws that apply to your visitors.
 */
let initialised = false

export function initAnalytics() {
  if (initialised || typeof window === 'undefined') return
  initialised = true

  if (config.gaMeasurementId) {
    const s = document.createElement('script')
    s.async = true
    s.src = `https://www.googletagmanager.com/gtag/js?id=${config.gaMeasurementId}`
    document.head.appendChild(s)
    window.dataLayer = window.dataLayer || []
    window.gtag = function gtag() {
      window.dataLayer.push(arguments)
    }
    window.gtag('js', new Date())
    // Page views are sent manually on route change (SPA).
    window.gtag('config', config.gaMeasurementId, { send_page_view: false })
  }

  if (config.metaPixelId) {
    /* Meta Pixel base code (minimal loader) */
    const f = window
    if (!f.fbq) {
      const n = (f.fbq = function fbq() {
        if (n.callMethod) n.callMethod.apply(n, arguments)
        else n.queue.push(arguments)
      })
      n.push = n
      n.loaded = true
      n.version = '2.0'
      n.queue = []
      const t = document.createElement('script')
      t.async = true
      t.src = 'https://connect.facebook.net/en_US/fbevents.js'
      document.head.appendChild(t)
      f.fbq('init', config.metaPixelId)
    }
  }
}

export function trackPageView(path) {
  if (window.gtag && config.gaMeasurementId) {
    window.gtag('event', 'page_view', { page_path: path, page_location: window.location.href, page_title: document.title })
  }
  if (window.fbq && config.metaPixelId) window.fbq('track', 'PageView')
}

export function trackEvent(name, params = {}) {
  if (window.gtag && config.gaMeasurementId) window.gtag('event', name, params)
  if (window.fbq && config.metaPixelId && name === 'generate_lead') window.fbq('track', 'Lead')
}
