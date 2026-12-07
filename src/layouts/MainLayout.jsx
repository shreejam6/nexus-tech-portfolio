import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'
import PageLoader from '../components/ui/PageLoader'
import ErrorBoundary from '../components/ui/ErrorBoundary'
import { trackPageView } from '../lib/analytics'
import BackgroundFX from '../components/fx/BackgroundFX'
import CursorFX from '../components/fx/CursorFX'
import ScrollProgress from '../components/fx/ScrollProgress'
import SmoothScroll from '../components/fx/SmoothScroll'
import { scrollToElement, scrollToTop } from '../lib/scroll'

/** Scroll to top on route change, or to the #hash target when present. */
function useScrollManagement() {
  const { pathname, hash, search } = useLocation()
  useEffect(() => {
    if (hash) {
      // Wait a frame so lazily-loaded content can render before scrolling.
      let tries = 0
      const tick = () => {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)))
        if (el) scrollToElement(el)
        else if (tries++ < 20) setTimeout(tick, 50)
      }
      tick()
    } else {
      scrollToTop()
    }
  }, [pathname, hash, search])

  useEffect(() => {
    trackPageView(pathname)
  }, [pathname])
}

export default function MainLayout() {
  useScrollManagement()
  const { pathname } = useLocation()
  return (
    <div className="relative isolate flex min-h-screen flex-col overflow-x-clip bg-ink">
      <SmoothScroll />
      <BackgroundFX />
      <ScrollProgress />
      <Navbar />
      <main id="main" className="flex-1" tabIndex={-1}>
        <ErrorBoundary key={pathname}>
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
      <WhatsAppButton />
      <CursorFX />
    </div>
  )
}
