import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'

/** Dark page header used across inner pages for a consistent brand feel. */
export default function PageHero({ eyebrow, title, description, breadcrumbs = [], children, aside }) {
  return (
    <section className="relative pt-32 pb-16 text-white sm:pt-36 sm:pb-20 lg:pb-24">
      <div className="bg-grid-dark mask-fade-b pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-brand/25 blur-[120px]"
        aria-hidden="true"
      />
      <div className="container-x relative">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-400">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              {breadcrumbs.map((b, i) => (
                <li key={b.label} className="flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
                  {b.to && i < breadcrumbs.length - 1 ? (
                    <Link to={b.to} className="hover:text-white">{b.label}</Link>
                  ) : (
                    <span aria-current="page" className="text-slate-200">{b.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className={aside ? 'grid items-end gap-12 lg:grid-cols-[1.3fr_1fr]' : ''}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            {eyebrow && <p className="eyebrow mb-5 text-sky">{eyebrow}</p>}
            <h1 className="text-4xl leading-[1.05] font-extrabold sm:text-5xl lg:text-6xl">{title}</h1>
            {description && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">{description}</p>}
            {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
          </motion.div>
          {aside}
        </div>
      </div>
    </section>
  )
}
