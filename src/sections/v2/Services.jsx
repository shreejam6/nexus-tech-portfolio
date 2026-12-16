import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Icon from '../../components/icons/Icon'
import Reveal from '../../components/ui/Reveal'
import { Eyebrow, Hl, PillButton, Title } from '../../components/v2/Kit'
import { services } from '../../data/services'

/** Every service as one row: icon, title, what it covers, and a link to its page. */
export default function Services() {
  return (
    <section id="services" className="relative py-16 sm:py-20 lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <Eyebrow>Services</Eyebrow>
            <Title>How we help you <Hl>grow</Hl> and <Hl>automate</Hl></Title>
            <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-slate-300">
              From the first website to the software that runs your operations, we design, build and support technology around the way your business works.
            </p>
            <PillButton to="/#contact" className="mt-9">Discuss Your Project</PillButton>
          </Reveal>
        </div>

        <ul className="border-t border-white/10">
          {services.map((s, i) => (
            <Reveal as="li" key={s.slug} id={`service-${s.slug}`} delay={(i % 3) * 0.05} className="scroll-mt-28 border-b border-white/10">
              <Link to={`/services/${s.slug}`} className="group flex gap-5 py-7 sm:gap-6">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/15 text-aqua transition-colors duration-300 group-hover:border-mint group-hover:bg-mint group-hover:text-ink">
                  <Icon name={s.icon} className="h-6 w-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-xl font-bold text-white sm:text-[1.35rem]">{s.title}</span>
                  <span className="mt-2 block text-[15px] leading-relaxed text-slate-400">{s.short}</span>
                  <span className="mt-3 block text-[13px] leading-relaxed text-slate-500">{s.capabilities.slice(0, 4).join(' • ')}</span>
                </span>
                <ArrowUpRight className="mt-1 h-6 w-6 shrink-0 text-slate-400 transition-all duration-300 group-hover:rotate-45 group-hover:text-leaf" aria-hidden="true" />
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
