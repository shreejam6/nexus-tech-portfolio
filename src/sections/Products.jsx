import { Check } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import ProductCard from '../components/ProductCard'
import Section from '../components/ui/Section'
import Reveal from '../components/ui/Reveal'
import Glow from '../components/ui/Glow'
import Icon from '../components/icons/Icon'
import Button from '../components/Button'
import { ChatVisual, MetaVisual, ShopifyVisual } from '../components/visuals/SolutionVisuals'
import { Stagger, StaggerItem, Tilt } from '../components/fx/Motion'
import { iconTile, label, panel, panelHover } from '../components/ui/styles'
import { productSolutions, products } from '../data/products'

const visuals = { shopify: ShopifyVisual, meta: MetaVisual, chatbot: ChatVisual }

export default function Products() {
  return (
    <Section id="products">
      <Glow className="top-1/4 left-1/3" size="h-[700px] w-[700px]" color="bg-brand/15" />
      <SectionHeading
        align="center"
        eyebrow="04 · Our Products"
        title="Technology Products Built to Make Business Smarter."
        description="Our own software, plus ready-to-launch solutions for selling and talking to customers online."
      />

      {products.map((p) => (
        <div key={p.slug} className="mt-16">
          <ProductCard product={p} />

          {/* Features as compact icon tiles */}
          <div id={`${p.slug}-features`} className="mt-6 scroll-mt-28">
            <Stagger as="ul" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6" stagger={0.04}>
              {p.features.map((f) => (
                <StaggerItem
                  as="li"
                  key={f.title}
                  title={f.text}
                  className={`group flex flex-col items-center gap-3 p-5 text-center ${panel} ${panelHover}`}
                >
                  <span className={iconTile}><Icon name={f.icon} className="h-5 w-5" /></span>
                  <span className="font-display text-[14px] leading-snug font-semibold text-white">{f.title}</span>
                </StaggerItem>
              ))}
              <StaggerItem as="li" className={`flex flex-col items-center justify-center gap-3 border-sky/30 bg-gradient-to-br from-brand/40 to-ink-2 p-5 text-center ${panel}`}>
                <span className="font-display text-[14px] font-semibold text-white">See it live</span>
                <Button to={`/?enquiry=demo&product=${p.slug}#contact`} size="sm" arrow>Request a Demo</Button>
              </StaggerItem>
            </Stagger>
          </div>

          {/* Benefits in one glance */}
          <Stagger as="ul" className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {p.benefits.map((b, i) => (
              <StaggerItem as="li" key={b.title} className={`p-5 ${panel}`}>
                <span className="font-display text-xs font-bold text-lime">{String(i + 1).padStart(2, '0')}</span>
                <p className="mt-2 font-display font-bold text-white">{b.title}</p>
                <p className="mt-1 text-[14px] leading-relaxed text-slate-400">{b.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      ))}

      {/* Product solutions */}
      <div className="mt-20">
        <SectionHeading align="center" as="h3" title="More Solutions From NexEdge Systems." description="Sell online, connect your social channels and answer customers instantly." />
        <Stagger as="ul" className="mt-14 grid gap-5 lg:grid-cols-3" stagger={0.1}>
          {productSolutions.map((s) => {
            const Visual = visuals[s.visual]
            return (
              <StaggerItem as="li" key={s.slug} id={`product-${s.slug}`} className="scroll-mt-28">
                <Tilt max={4} className={`group flex h-full flex-col p-6 ${panel} ${panelHover}`}>
                  {Visual && <Visual />}
                  <div className="mt-6 flex items-center gap-3">
                    <span className={iconTile}><Icon name={s.icon} className="h-5 w-5" /></span>
                    <h4 className="font-display text-lg leading-snug font-bold text-white">{s.name}</h4>
                  </div>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-300">{s.tagline}</p>
                  <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    {s.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-[13.5px] leading-snug text-slate-300">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-lime/15 text-lime"><Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" /></span>{pt}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    <Button to={`/services/${s.slug}`} variant="outline" size="sm">Learn more</Button>
                    <Button to={`/?service=${s.slug}#contact`} size="sm" arrow>Discuss this</Button>
                  </div>
                </Tilt>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>

      <Reveal className="mt-12 flex flex-wrap items-center justify-center gap-3 text-center text-slate-400">
        <span className={`${label} rounded-full border border-sky/30 bg-sky/10 px-3 py-1 text-sky`}>Roadmap</span>
        <span><span className="text-white">More products are on the way</span> — we plan to extend our product line into other industries we serve.</span>
      </Reveal>
    </Section>
  )
}
