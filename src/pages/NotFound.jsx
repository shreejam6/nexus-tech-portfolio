import { Link } from 'react-router-dom'
import Button from '../components/Button'
import { useSEO } from '../hooks/useSEO'

const links = [
  { label: 'Services', to: '/#services' },
  { label: 'Solutions', to: '/#solutions' },
  { label: 'NEXCRM', to: '/#products' },
  { label: 'Portfolio', to: '/#portfolio' },
  { label: 'Contact', to: '/#contact' },
]

export default function NotFound() {
  useSEO({ title: 'Page not found', description: 'The page you are looking for could not be found.', noindex: true })
  return (
    <section className="relative flex min-h-[88vh] items-center overflow-hidden pt-24 text-white">
      <div className="bg-grid-dark mask-fade-b pointer-events-none absolute inset-0" aria-hidden="true" />
      <p className="pointer-events-none absolute right-[-2vw] bottom-[-6vw] font-display text-[42vw] leading-none font-extrabold tracking-tighter text-white/[0.03] select-none lg:text-[28rem]" aria-hidden="true">404</p>
      <div className="container-x relative">
        <p className="eyebrow text-sky">Error 404</p>
        <h1 className="mt-5 max-w-2xl text-4xl leading-tight font-extrabold sm:text-6xl">This page isn't built yet.</h1>
        <p className="mt-6 max-w-lg text-lg text-slate-300">The link may be broken or the page may have moved. Let's get you back on track.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button to="/" size="lg" arrow>Back to homepage</Button>
          <Button to="/#contact" size="lg" variant="outlineDark">Contact us</Button>
        </div>
        <ul className="mt-14 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
          {links.map((l) => <li key={l.to}><Link to={l.to} className="hover:text-white">{l.label} →</Link></li>)}
        </ul>
      </div>
    </section>
  )
}
