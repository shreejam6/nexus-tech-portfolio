import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import ContactForm from '../components/ContactForm'
import Section from '../components/ui/Section'
import Reveal from '../components/ui/Reveal'
import Glow from '../components/ui/Glow'
import { LinkedInIcon, WhatsAppIcon } from '../components/icons/SocialIcons'
import { site } from '../data/site'
import { getService } from '../data/services'
import { getProductSolution } from '../data/products'
import { enquiryOptions } from '../data/navigation'
import { whatsappLink } from '../config'
import SectionHeading from '../components/SectionHeading'
import { Stagger, StaggerItem } from '../components/fx/Motion'
import { label, panel } from '../components/ui/styles'

function InfoRow({ icon: I, label, children }) {
  return (
    <div className="flex gap-4 py-4">
      <I className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
      <div className="min-w-0">
        <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">{label}</p>
        <div className="mt-1 text-[15px] break-words text-slate-200">{children}</div>
      </div>
    </div>
  )
}

const nextSteps = [
  ['We review your enquiry', 'Our team reads every enquiry and looks at your requirements.'],
  ['An introductory conversation', 'We discuss your business, goals and constraints in more detail.'],
  ['A proposed approach', 'You receive a recommended solution, scope and next steps.'],
]

/**
 * Contact & demo requests. Other sections pre-fill it via the URL:
 *   /?service=<slug>#contact, /?industry=<name>#contact, /?enquiry=demo&product=<slug>#contact
 */
export default function Contact({ intro }) {
  const [params] = useSearchParams()
  const serviceParam = params.get('service') ?? ''
  const serviceTitle = getService(serviceParam)?.title ?? getProductSolution(serviceParam)?.name ?? ''
  const industryParam = params.get('industry') ?? ''
  const industry = enquiryOptions.industries.includes(industryParam) ? industryParam : ''
  const wantsDemo = params.get('enquiry') === 'demo'
  const [mode, setMode] = useState(wantsDemo ? 'demo' : 'project')
  const wa = whatsappLink()

  // Follow the URL when another section links here with a new intent.
  useEffect(() => {
    setMode(wantsDemo ? 'demo' : 'project')
  }, [wantsDemo, serviceTitle, industry])

  return (
    <Section id="contact" className="pb-20 lg:pb-24">
      <Glow className="-top-20 left-1/4" size="h-[640px] w-[900px]" color="bg-brand/20" />

      {/* Closing statement flows straight into the form */}
      {intro ?? (
        <SectionHeading
        align="center"
        eyebrow="08 · Contact"
        title="Have an Idea? Let's Build It."
        description="Tell us a little about your business and what you need. We'll come back with a clear next step."
      />
      )}

      <div className="mt-14 grid gap-5 lg:grid-cols-[1.45fr_1fr] lg:items-start">
        <Reveal className={`p-6 sm:p-10 ${panel}`}>
          <div role="tablist" aria-label="Enquiry type" className="mb-8 inline-flex rounded-xl border border-edge bg-ink p-1">
            {[['project', 'Start Your Project'], ['demo', 'Request a Demo']].map(([k, l]) => (
              <button
                key={k}
                role="tab"
                type="button"
                aria-selected={mode === k}
                onClick={() => setMode(k)}
                className={`relative isolate rounded-md px-4 py-2 text-sm font-semibold transition-colors duration-300 ${mode === k ? 'text-ink' : 'text-slate-400 hover:text-white'}`}
              >
                {mode === k && <motion.span layoutId="contact-mode" transition={{ type: 'spring', stiffness: 380, damping: 34 }} className="absolute inset-0 -z-10 rounded-md bg-mist" aria-hidden="true" />}
                {l}
              </button>
            ))}
          </div>
          {mode === 'project' ? (
            <ContactForm key={`p-${serviceTitle}-${industry}`} defaultService={serviceTitle} defaultIndustry={industry} submitLabel="Start Your Project" />
          ) : (
            <ContactForm key="demo" variant="demo" />
          )}
        </Reveal>

        <Stagger className="space-y-5 lg:sticky lg:top-28" stagger={0.1}>
          <StaggerItem className={`p-7 ${panel}`}>
            <h3 className={label}>Contact details</h3>
            <div className="mt-2 divide-y divide-white/8">
              <InfoRow icon={Mail} label="Business email"><a href={`mailto:${site.contact.email}`} className="hover:text-sky">{site.contact.email}</a></InfoRow>
              <InfoRow icon={Phone} label="Business phone">
                {site.contact.phones.map((p) => (
                  <a key={p.href} href={`tel:${p.href}`} className="group block py-1 first:pt-0 last:pb-0">
                    <span className="block font-medium text-white">{p.name}</span>
                    <span className="block text-slate-300 transition-colors group-hover:text-sky">{p.display}</span>
                  </a>
                ))}
              </InfoRow>
              <InfoRow icon={MapPin} label="Office">{site.contact.address.map((l) => <span key={l} className="block">{l}</span>)}</InfoRow>
              <InfoRow icon={Clock} label="Hours">{site.contact.hours}</InfoRow>
              <InfoRow icon={LinkedInIcon} label="LinkedIn">
                <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-sky">Follow NexEdge Systems</a>
              </InfoRow>
            </div>
          </StaggerItem>

          <StaggerItem className={`p-7 ${panel}`}>
            <div className="flex items-center gap-3">
              <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
              <h3 className="font-display text-lg font-bold text-white">WhatsApp enquiry</h3>
            </div>
            {wa ? (
              <div className="mt-4 space-y-4">
                <p className="text-sm leading-relaxed text-slate-400">Message our sales team on WhatsApp and we'll reply as soon as we can.</p>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-5 font-display font-semibold text-ink hover:brightness-95">
                  <WhatsAppIcon className="h-4 w-4" />Chat on WhatsApp
                </a>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                <p className="text-sm leading-relaxed text-slate-400">Prefer to talk? Call us directly.</p>
                <div className="flex flex-wrap gap-2">
                  {site.contact.phones.map((p) => (
                    <a key={p.href} href={`tel:${p.href}`} className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-4 text-sm font-semibold text-white transition-colors hover:border-sky/50 hover:bg-sky/10">
                      <Phone className="h-4 w-4 text-sky" aria-hidden="true" />Call {p.name.split(' ')[0]}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </StaggerItem>

          <StaggerItem className={`p-7 ${panel}`}>
            <h3 className={label}>What happens next</h3>
            <ol className="mt-5 space-y-5">
              {nextSteps.map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand/20 font-display text-xs font-bold text-sky">{i + 1}</span>
                  <div>
                    <p className="font-semibold text-white">{t}</p>
                    <p className="mt-0.5 text-sm text-slate-400">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </StaggerItem>
        </Stagger>
      </div>
    </Section>
  )
}
