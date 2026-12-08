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
import { homeSeo } from '../data/seo'

/**
 * The whole Nexus Tech website as one continuous page. Every section sits
 * on the same dark canvas, so scrolling flows without visible breaks.
 */
export default function Home() {
  useSEO({ fullTitle: homeSeo.title, description: homeSeo.description, path: '/' })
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
