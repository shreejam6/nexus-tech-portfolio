import { Link } from 'react-router-dom'
import AnchorLink from './AnchorLink'
import { Mail, MapPin, Phone } from 'lucide-react'
import Logo from './Logo'
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from './icons/SocialIcons'
import { site } from '../data/site'
import { featuredServices } from '../data/services'
import { industries } from '../data/industries'
import { productSolutions, products } from '../data/products'
import { legalNav } from '../data/navigation'
import { whatsappLink } from '../config'

function Column({ title, links }) {
  return (
    <div>
      <h3 className="eyebrow text-slate-500">{title}</h3>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.to}>
            <AnchorLink to={l.to} className="text-[14px] text-slate-300 transition-colors hover:text-white">{l.label}</AnchorLink>
          </li>
        ))}
      </ul>
    </div>
  )
}

const YEAR = new Date().getFullYear()

export default function Footer() {
  const wa = whatsappLink()
  const socials = [
    { label: 'LinkedIn', href: site.social.linkedin, Icon: LinkedInIcon },
    { label: 'Instagram', href: site.social.instagram, Icon: InstagramIcon },
    { label: 'WhatsApp', href: wa, Icon: WhatsAppIcon },
  ].filter((s) => s.href)

  return (
    <footer className="relative text-white">
      <div className="container-x pt-12 pb-10">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_2.6fr]">
          <div>
            <AnchorLink to="/#top" aria-label="Nexus Tech — home"><Logo variant="full" /></AnchorLink>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-slate-400">
              A technology and software development company helping businesses innovate, automate and scale through custom software, CRM systems, automation and data.
            </p>
            <ul className="mt-8 space-y-3 text-[14px] text-slate-300">
              <li><a href={`mailto:${site.contact.email}`} className="inline-flex items-center gap-3 hover:text-white"><Mail className="h-4 w-4 text-sky" aria-hidden="true" />{site.contact.email}</a></li>
              {site.contact.phones.map((p) => (
                <li key={p.href}><a href={`tel:${p.href}`} className="inline-flex items-center gap-3 hover:text-white"><Phone className="h-4 w-4 text-sky" aria-hidden="true" /><span>{p.name} <span className="text-slate-500">·</span> {p.display}</span></a></li>
              ))}
              <li className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 text-sky" aria-hidden="true" /><span>{site.contact.address.join(', ')}</span></li>
            </ul>
            <div className="mt-8 flex gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Nexus Tech on ${label}`}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:border-white/25 hover:text-white">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            <Column title="Company" links={[
              { label: 'About Us', to: '/#about' }, { label: 'Portfolio', to: '/#portfolio' }, { label: 'Careers', to: '/#careers' },
              { label: 'Insights', to: '/#insights' }, { label: 'Contact', to: '/#contact' },
            ]} />
            <Column title="Services" links={[...featuredServices.map((s) => ({ label: s.homeTitle ?? s.title, to: `/#service-${s.slug}` })), { label: 'All services', to: '/#services' }]} />
            <Column title="Industries" links={industries.map((i) => ({ label: i.title, to: `/#solution-${i.slug}` }))} />
            <Column title="Products" links={[...products.map((p) => ({ label: p.name, to: `/#${p.slug}` })), ...productSolutions.map((x) => ({ label: x.short, to: `/#product-${x.slug}` })), { label: 'Request a demo', to: '/?enquiry=demo#contact' }]} />
          </div>
        </div>

        <div className="mt-20 border-t border-white/8 pt-10">
          <p className="font-display text-[15vw] leading-[0.88] font-extrabold tracking-tighter text-white/[0.06] select-none sm:text-[12vw] xl:text-[9.5rem]" aria-hidden="true">
            WE BUILD<br />WHAT&apos;S NEXT.
          </p>
          <div className="mt-10 flex flex-col gap-4 text-[13px] text-slate-500 md:flex-row md:items-center md:justify-between">
            <p>© {YEAR} {site.legalName}. All rights reserved. · {site.subTagline}</p>
            <ul className="flex flex-wrap gap-6">
              {legalNav.map((l) => <li key={l.to}><Link to={l.to} className="hover:text-white">{l.label}</Link></li>)}
              <li><a href="/sitemap.xml" className="hover:text-white">Sitemap</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
