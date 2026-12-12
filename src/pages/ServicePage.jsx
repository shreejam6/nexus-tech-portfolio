import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight, Check, ChevronDown, Phone, X } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import Reveal from '../components/ui/Reveal'
import Glow from '../components/ui/Glow'
import Button from '../components/Button'
import AnchorLink from '../components/AnchorLink'
import SectionHeading from '../components/SectionHeading'
import Icon from '../components/icons/Icon'
import { Stagger, StaggerItem } from '../components/fx/Motion'
import { chip, iconTile, label, panel, panelHover, subPanel } from '../components/ui/styles'
import { getServicePage, servicePages } from '../data/seo'
import { getIndustry } from '../data/industries'
import { processSteps } from '../data/process'
import { site } from '../data/site'
import { useSEO } from '../hooks/useSEO'
import NotFound from './NotFound'

/**
 * Search landing page for one service (/services/<slug>).
 * The home page stays a single scrolling page; these pages give Google
 * one focused page per service to rank.
 */
export default function ServicePage() {
  const { slug } = useParams()
  const page = getServicePage(slug)
  if (!page) return <NotFound />
  return <ServiceContent key={page.slug} page={page} />
}

function ServiceContent({ page }) {
  useSEO({ title: page.seoTitle, description: page.description, path: page.path })
  const industries = (page.industries ?? []).map(getIndustry).filter(Boolean)
  const others = servicePages.filter((p) => p.slug !== page.slug)
  const [primaryPhone] = site.contact.phones

  return (
    <>
      <PageHero
        eyebrow={page.kind === 'solution' ? 'Solutions · Pune' : 'Services · Pune'}
        title={page.h1}
        description={page.summary}
        breadcrumbs={[{ label: 'Services', to: '/#services' }, { label: page.name }]}
        aside={
          <div className={`hidden p-7 lg:block ${panel}`}>
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-sky text-white shadow-[0_14px_36px_-10px_rgb(57_131_255/0.9)]">
              <Icon name={page.icon} className="h-6 w-6" />
            </span>
            <p className={`mt-6 ${label}`}>At a glance</p>
            <ul className="mt-3 space-y-2.5">
              {page.deliverables.slice(0, 4).map((d) => (
                <li key={d} className="flex gap-2.5 text-[14.5px] leading-snug text-slate-200">
                  <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-lime/15 text-lime"><Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" /></span>{d}
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <Button to={`/?service=${page.slug}#contact`} size="lg" arrow>Discuss your project</Button>
        {primaryPhone && <Button href={`tel:${primaryPhone.href}`} variant="outline" size="lg" icon={Phone}>Call {primaryPhone.display}</Button>}
      </PageHero>

      {/* Overview + challenges */}
      <Section className="pt-8! sm:pt-12!">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <Reveal>
            <h2 className="text-3xl leading-tight font-bold text-white sm:text-4xl">{page.name} built around your business</h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-300">{page.overview}</p>
          </Reveal>
          {page.problems?.length > 0 && (
            <Reveal delay={0.1} className="rounded-2xl border border-amber-300/15 bg-amber-400/[0.04] p-7">
              <h3 className="text-xs font-bold tracking-[0.12em] text-amber-200/80 uppercase">Problems we solve</h3>
              <ul className="mt-5 space-y-3.5">
                {page.problems.map((p) => (
                  <li key={p} className="flex gap-3 text-[15px] leading-snug text-slate-200">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-400/15 text-amber-300"><X className="h-3 w-3" strokeWidth={3} aria-hidden="true" /></span>{p}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </Section>

      {/* Deliverables */}
      <Section className="pt-0!">
        <Glow className="top-0 -right-72" color="bg-sky/10" />
        <SectionHeading eyebrow="What we deliver" title={`Our ${page.shortName} services`} />
        <Stagger as="ul" className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
          {page.deliverables.map((d, i) => (
            <StaggerItem as="li" key={d} className={`group p-6 ${panel} ${panelHover}`}>
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand/20 font-display text-xs font-bold text-sky transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="mt-4 font-display text-[1.05rem] leading-snug font-bold text-white">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>

        {page.capabilities?.length > 0 && (
          <Reveal className="mt-12">
            <h3 className={label}>Technologies &amp; capabilities</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {page.capabilities.map((c) => <li key={c} className={chip}>{c}</li>)}
            </ul>
          </Reveal>
        )}
      </Section>

      {/* Typical projects + industries */}
      <Section className="pt-0!">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          {page.useCases?.length > 0 && (
            <Reveal>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">Typical {page.shortName.toLowerCase()} projects</h2>
              <ul className="mt-6 space-y-3">
                {page.useCases.map((u) => (
                  <li key={u} className={`flex gap-3 p-4 text-[15px] leading-snug text-slate-200 ${subPanel}`}>
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime/15 text-lime"><Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" /></span>{u}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
          {industries.length > 0 && (
            <Reveal delay={0.1}>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">Industries we build for</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {industries.map((ind) => (
                  <li key={ind.slug}>
                    <AnchorLink to={`/#solution-${ind.slug}`} className={`group flex items-center gap-3 p-4 ${panel} ${panelHover}`}>
                      <span className={iconTile}><Icon name={ind.icon} className="h-5 w-5" /></span>
                      <span className="font-display font-semibold text-white">{ind.title}</span>
                    </AnchorLink>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </Section>

      {/* Process */}
      <Section className="pt-0!">
        <SectionHeading eyebrow="How we work" title="From first conversation to launch and beyond." />
        <Stagger as="ol" className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
          {processSteps.map((s, i) => (
            <StaggerItem as="li" key={s.title} className={`group flex gap-4 p-6 ${panel}`}>
              <span className={iconTile}><Icon name={s.icon} className="h-5 w-5" /></span>
              <div>
                <p className="font-display text-xs font-bold text-lime">Step {i + 1}</p>
                <p className="mt-1 font-display font-bold text-white">{s.title}</p>
                <p className="mt-1 text-[14px] leading-relaxed text-slate-400">{s.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* FAQ */}
      <Section className="pt-0!">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <Reveal>
            <h2 className="text-3xl leading-tight font-bold text-white sm:text-4xl">Frequently asked questions</h2>
            <p className="mt-4 text-slate-400">About {page.name.toLowerCase()} with NexEdge Systems.</p>
          </Reveal>
          <Reveal delay={0.1} className="space-y-3">
            {page.faqs.map((f, i) => (
              <details key={f.q} open={i === 0} className={`group p-0 ${panel}`}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-display font-semibold text-white [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-sky transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="px-5 pb-5 leading-relaxed text-slate-300">{f.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </Section>

      {/* CTA */}
      <Section className="pt-0!">
        <Reveal className="relative overflow-hidden rounded-3xl border border-sky/25 bg-gradient-to-br from-brand/40 via-ink-2 to-ink-2 p-8 sm:p-12">
          <h2 className="max-w-2xl text-3xl leading-tight font-bold text-white sm:text-4xl">Planning a {page.shortName.toLowerCase()} project?</h2>
          <p className="mt-4 max-w-xl text-lg text-slate-300">Tell us what you need. We will come back with a clear next step.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to={`/?service=${page.slug}#contact`} size="lg" arrow>Start your project</Button>
            <Button href={`mailto:${site.contact.email}?subject=${encodeURIComponent(`${page.name} enquiry`)}`} variant="outline" size="lg">Email {site.contact.email}</Button>
          </div>
        </Reveal>
      </Section>

      {/* Other services — internal links */}
      <Section className="pt-0!">
        <h2 className={label}>Other services</h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {others.map((o) => (
            <li key={o.slug}>
              <Link to={o.path} className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-sm text-slate-300 transition-colors hover:border-sky/50 hover:bg-sky/10 hover:text-white">
                {o.name}<ArrowUpRight className="h-3.5 w-3.5 text-sky" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
