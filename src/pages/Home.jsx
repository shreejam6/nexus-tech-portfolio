import Hero from '../sections/Hero'
import About from '../sections/v2/About'
import Services from '../sections/v2/Services'
import Solutions from '../sections/v2/Solutions'
import Work from '../sections/v2/Work'
import Products from '../sections/v2/Products'
import { ContactBlock } from '../sections/v2/Closing'
import { useSEO } from '../hooks/useSEO'
import { homeSeo } from '../data/seo'

/** The NexEdge Systems website as one continuous page (2027 redesign). */
export default function Home() {
  useSEO({ fullTitle: homeSeo.title, description: homeSeo.description, path: '/' })
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Solutions />
      <Work />
      <Products />
      <ContactBlock />
    </>
  )
}
