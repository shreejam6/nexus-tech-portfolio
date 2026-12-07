import Hero from '../sections/Hero'
import About from '../sections/About'
import Services from '../sections/Services'
import Solutions from '../sections/Solutions'
import Products from '../sections/Products'
import WhyUs from '../sections/WhyUs'
import Work from '../sections/Work'
import Insights from '../sections/Insights'
import Careers from '../sections/Careers'
import Contact from '../sections/Contact'
import { useSEO } from '../hooks/useSEO'

/**
 * The whole Nexus Tech website as one continuous page. Every section sits
 * on the same dark canvas, so scrolling flows without visible breaks.
 */
export default function Home() {
  useSEO({
    title: null,
    description:
      'Nexus Tech builds custom software, CRM systems, business automation, API integrations and analytics for growing businesses — and NEXCRM, a CRM for real estate. We Build What’s Next.',
    path: '/',
  })
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Solutions />
      <Products />
      <WhyUs />
      <Work />
      <Insights />
      <Careers />
      <Contact />
    </>
  )
}
