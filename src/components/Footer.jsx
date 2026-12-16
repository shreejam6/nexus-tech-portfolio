import { Link } from 'react-router-dom'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import AnchorLink from './AnchorLink'
import Logo from './Logo'
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from './icons/SocialIcons'
import { site } from '../data/site'
import { services } from '../data/services'
import { industries } from '../data/industries'
import { legalNav } from '../data/navigation'
import { whatsappLink } from '../config'

const YEAR = new Date().getFullYear()

const quickLinks = [
  { label: 'Home', to: '/#top' },
  { label: 'About', to: '/#about' },
  { label: 'Work', to: '/#portfolio' },
  { label: 'Products', to: '/#products' },
]

function Column({ title, children }) {
  return (
    <div>
      <h3 className="font-display text-lg font-bold text-white">{title}</h3>
      <ul className="mt-5 space-y-3">{children}</ul>
    </div>
  )
}

function Dot({ to, children }) {
  return (
    <li className="flex items-center gap-2.5 text-[14px] text-slate-300">
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-mint" aria-hidden="true" />
      <AnchorLink to={to} className="transition-colors hover:text-white">{children}</AnchorLink>
    </li>
  )
}

function ContactRow({ icon: I, children }) {
  return (
    <li className="flex items-start gap-3.5 text-[14px] text-slate-300">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-aqua to-mint text-ink">
        <I className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="min-w-0 pt-2.5 break-words">{children}</span>
    </li>
  )
}

export default function Footer() {
  const wa = whatsappLink()
  const socials = [
    { label: 'LinkedIn', href: site.social.linkedin, Icon: LinkedInIcon },
    { label: 'Instagram', href: site.social.instagram, Icon: InstagramIcon },
    { label: 'WhatsApp', href: wa, Icon: WhatsAppIcon },
  ].filter((s) => s.href)

  return (
    <footer className="relative border-t border-white/10 text-white">
      <div className="container-x pt-16 pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
          <div>
            <AnchorLink to="/#top" aria-label="NexEdge Systems — home"><Logo variant="full" /></AnchorLink>
            <ul className="mt-7 flex flex-wrap gap-x-4 gap-y-2 text-[14px] text-slate-300">
              {quickLinks.map((l) => (
                <li key={l.to}><AnchorLink to={l.to} className="hover:text-white">{l.label}</AnchorLink></li>
              ))}
            </ul>
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-slate-400">{site.description}</p>
          </div>

          <Column title="Solutions">
            {industries.map((i) => <Dot key={i.slug} to={`/#solution-${i.slug}`}>{i.title}</Dot>)}
          </Column>

          <Column title="Services">
            {services.filter((s) => s.featured).map((s) => <Dot key={s.slug} to={`/services/${s.slug}`}>{s.title}</Dot>)}
            <Dot to="/#services">All services</Dot>
          </Column>

          <Column title="Contact">
            <ContactRow icon={Phone}>
              {site.contact.phones.map((p) => (
                <a key={p.href} href={`tel:${p.href}`} className="block hover:text-white">{p.name}: {p.display}</a>
              ))}
            </ContactRow>
            <ContactRow icon={Mail}><a href={`mailto:${site.contact.email}`} className="hover:text-white">{site.contact.email}</a></ContactRow>
            <ContactRow icon={MapPin}>{site.contact.address.join(', ')}</ContactRow>
            <ContactRow icon={Clock}>{site.contact.hours}</ContactRow>
            {socials.length > 0 && (
              <li className="flex items-center gap-3 pt-2">
                <span className="text-[14px] font-semibold text-white">Follow on:</span>
                {socials.map(({ label, href, Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`NexEdge Systems on ${label}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-slate-300 transition-colors hover:border-mint hover:text-leaf">
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </li>
            )}
          </Column>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-[13px] text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>Copyright © {YEAR} | {site.legalName} | All rights reserved.</p>
          <ul className="flex flex-wrap gap-6">
            {legalNav.map((l) => <li key={l.to}><Link to={l.to} className="hover:text-white">{l.label}</Link></li>)}
            <li><a href="/sitemap.xml" className="hover:text-white">Sitemap</a></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
