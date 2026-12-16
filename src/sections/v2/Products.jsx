import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Icon from '../../components/icons/Icon'
import Reveal from '../../components/ui/Reveal'
import AnchorLink from '../../components/AnchorLink'
import { Eyebrow, Hl, PillButton, Title } from '../../components/v2/Kit'
import { productSolutions, products } from '../../data/products'

/** NEXCRM plus our ready-to-deliver offerings, in one bordered panel. */
export default function Products() {
  const crm = products[0]
  const items = [
    { id: crm.slug, icon: crm.icon, name: crm.name, sub: crm.category, text: crm.description, to: `/?enquiry=demo&product=${crm.slug}#contact`, cta: 'Request a demo' },
    ...productSolutions.map((p) => ({ id: `product-${p.slug}`, icon: p.icon, name: p.short, sub: p.name, text: p.tagline, to: `/services/${p.slug}`, cta: 'Learn more' })),
  ]

  return (
    <section id="products" className="relative py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <Reveal className="rounded-[2rem] border-2 border-aqua/50 bg-ink-2 p-7 sm:p-10 lg:p-12">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>Our Products</Eyebrow>
              <Title>Our own product &amp; <Hl>ready solutions</Hl></Title>
            </div>
            <PillButton to={`/?enquiry=demo&product=${crm.slug}#contact`}>Request a Demo</PillButton>
          </div>

          <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/10">
            {items.map((it) => (
              <li key={it.id} id={it.id} className="flex scroll-mt-28 flex-col lg:px-7 lg:first:pl-0 lg:last:pr-0">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 text-aqua">
                  <Icon name={it.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-white">{it.name}</h3>
                <p className="mt-1 text-[13px] font-semibold text-leaf">{it.sub}</p>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-slate-400">{it.text}</p>
                {it.to.startsWith('/services') ? (
                  <Link to={it.to} className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white">{it.cta}<ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden="true" /></Link>
                ) : (
                  <AnchorLink to={it.to} className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white">{it.cta}<ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden="true" /></AnchorLink>
                )}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-10 flex justify-center">
          <p className="inline-flex flex-wrap items-center justify-center gap-3 text-center text-[15px] text-slate-300">
            <span className="rounded-full bg-mint px-3 py-1 text-[13px] font-bold text-ink">Have an idea?</span>
            Let&apos;s turn it into working software.
            <AnchorLink to="/#contact" className="font-bold text-white underline decoration-mint decoration-2 underline-offset-4 hover:text-leaf">Let&apos;s Talk</AnchorLink>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
