import { useMemo, useState } from 'react'
import { Loader2, Send } from 'lucide-react'
import FormField from './ui/FormField'
import { FormResult } from './ui/FormStatus'
import { useForm } from '../hooks/useForm'
import { rules } from '../lib/validation'
import { NoFormServiceError, leadToText, submitLead } from '../lib/leads'
import { trackEvent } from '../lib/analytics'
import { integrations } from '../config'
import { site } from '../data/site'
import { services } from '../data/services'
import { productSolutions, products } from '../data/products'
import { enquiryOptions } from '../data/navigation'

const projectSchema = {
  fullName: [rules.required('Full name'), rules.minLength(2, 'Full name'), rules.maxLength(100, 'Full name')],
  company: [rules.maxLength(120, 'Company name')],
  email: [rules.required('Email address'), rules.email()],
  phone: [rules.required('Phone number'), rules.phone()],
  industry: [rules.required('Industry')],
  service: [rules.required('Service')],
  message: [rules.required('Project description'), rules.minLength(20, 'Project description'), rules.maxLength(4000, 'Project description')],
}

const demoSchema = {
  fullName: projectSchema.fullName,
  company: [rules.required('Company name'), rules.maxLength(120, 'Company name')],
  email: projectSchema.email,
  phone: projectSchema.phone,
  product: [rules.required('Product')],
  message: [rules.maxLength(2000, 'Message')],
}

const labels = {
  fullName: 'Full name', company: 'Company', email: 'Email', phone: 'Phone', industry: 'Industry',
  service: 'Service required', product: 'Product', budget: 'Estimated budget', message: 'Details',
}

/**
 * Enquiry form.
 *  variant="project" — full project enquiry (Contact page)
 *  variant="demo"    — product demo request / product enquiry
 */
export default function ContactForm({ variant = 'project', defaultService = '', defaultIndustry = '', defaultProduct = '', submitLabel }) {
  const isDemo = variant === 'demo'
  const initial = useMemo(
    () => ({ fullName: '', company: '', email: '', phone: '', industry: defaultIndustry, service: defaultService, product: defaultProduct || (isDemo ? products[0]?.name ?? '' : ''), budget: '', message: '' }),
    [defaultService, defaultIndustry, defaultProduct, isDemo],
  )
  const { values, field, validateAll, reset, formRef } = useForm(initial, isDemo ? demoSchema : projectSchema)
  const [status, setStatus] = useState('idle') // idle | submitting | success | error | email

  const subject = isDemo ? `Demo request: ${values.product}` : `Project enquiry: ${values.service || 'General'}`
  const plainText = leadToText(values, labels)
  const mailto = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(plainText)}`

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!validateAll()) return
    // No form service connected yet: hand the enquiry to the visitor's email app.
    if (!integrations.leads) {
      window.location.href = mailto
      setStatus('email')
      return
    }
    setStatus('submitting')
    try {
      await submitLead(isDemo ? 'demo-request' : 'project-enquiry', values)
      trackEvent('generate_lead', { form: variant })
      setStatus('success')
    } catch (err) {
      setStatus(err instanceof NoFormServiceError ? 'email' : 'error')
    }
  }

  const handleReset = () => {
    reset()
    setStatus('idle')
  }

  if (status === 'success') return <FormResult status="success" onReset={handleReset} successText={isDemo ? 'Thank you — your demo request has been received. Our team will contact you to schedule it.' : undefined} />

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5" aria-label={isDemo ? 'Request a demo' : 'Project enquiry'}>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Full Name" required autoComplete="name" placeholder="Your full name" {...field('fullName')} />
        <FormField label="Company Name" required={isDemo} optional={!isDemo} autoComplete="organization" placeholder="Company or organisation" {...field('company')} />
        <FormField label="Email Address" required type="email" autoComplete="email" inputMode="email" placeholder="you@company.com" {...field('email')} />
        <FormField label="Phone Number" required type="tel" autoComplete="tel" inputMode="tel" placeholder="+00 0000 000 000" {...field('phone')} />

        {isDemo ? (
          <FormField label="Product" required as="select" options={products.map((p) => p.name)} className="sm:col-span-2" {...field('product')} />
        ) : (
          <>
            <FormField label="Industry" required as="select" options={enquiryOptions.industries} {...field('industry')} />
            <FormField label="Service Required" required as="select" options={[...services.map((s) => s.title), ...productSolutions.map((p) => p.name), 'Not sure yet']} {...field('service')} />
            <FormField label="Estimated Budget" optional as="select" options={enquiryOptions.budgets} className="sm:col-span-2" {...field('budget')} />
          </>
        )}

        <FormField
          label={isDemo ? 'What would you like to see?' : 'Project Description'}
          required={!isDemo}
          optional={isDemo}
          as="textarea"
          className="sm:col-span-2"
          placeholder={isDemo ? 'Team size, current tools, or anything specific you want covered in the demo.' : 'Tell us about your business, the challenge you want to solve and any timelines.'}
          hint={isDemo ? undefined : 'At least 20 characters.'}
          {...field('message')}
        />
      </div>

      {(status === 'email' || status === 'error') && <FormResult status={status} mailto={mailto} plainText={plainText} />}

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-slate-500 sm:max-w-xs">
          By submitting, you agree to our <a href="/privacy-policy" className="underline underline-offset-2 hover:text-white">Privacy Policy</a>. We only use your details to respond to your enquiry.
        </p>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-brand px-6 font-display font-semibold text-white shadow-[0_8px_24px_-8px_rgb(21_86_219/0.6)] transition-colors hover:bg-brand-700 disabled:opacity-60"
        >
          {status === 'submitting' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
          {status === 'submitting' ? 'Sending…' : submitLabel ?? (isDemo ? 'Request a Demo' : 'Send Enquiry')}
        </button>
      </div>
    </form>
  )
}
