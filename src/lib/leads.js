import { config, integrations } from '../config'

/**
 * Lead submission layer. All enquiry forms go through this module.
 *
 * Two ways to receive submissions (set one in Vercel → Environment Variables):
 *  1. VITE_WEB3FORMS_KEY  — free Web3Forms access key; each enquiry is emailed
 *     to the address the key was created with. No backend needed.
 *  2. VITE_LEAD_ENDPOINT  — your own API / NEXCRM endpoint that accepts JSON.
 *
 * With neither set, the forms hand the enquiry to the visitor's email app.
 */
export class NoFormServiceError extends Error {
  constructor() {
    super('No form service configured')
    this.name = 'NoFormServiceError'
  }
}

const WEB3FORMS_URL = 'https://api.web3forms.com/submit'

/** Normalised payload shape — designed to map cleanly onto CRM lead fields. */
export function toLeadPayload(formType, values) {
  return {
    formType, // 'project-enquiry' | 'demo-request' | 'product-enquiry'
    source: 'website',
    page: typeof window !== 'undefined' ? window.location.pathname : '',
    submittedAt: new Date().toISOString(),
    contact: {
      name: values.fullName?.trim(),
      company: values.company?.trim() || null,
      email: values.email?.trim(),
      phone: values.phone?.trim(),
    },
    details: {
      industry: values.industry || null,
      service: values.service || null,
      product: values.product || null,
      budget: values.budget || null,
      message: values.message?.trim(),
    },
  }
}

const formTitles = {
  'project-enquiry': 'New project enquiry',
  'demo-request': 'New demo request',
  'product-enquiry': 'New product enquiry',
}

/** Flat, readable fields for the notification email Web3Forms sends. */
function toEmailFields(formType, values) {
  const p = toLeadPayload(formType, values)
  const fields = {
    Name: p.contact.name,
    Email: p.contact.email,
    Phone: p.contact.phone,
    Company: p.contact.company,
    Industry: p.details.industry,
    Service: p.details.service,
    Product: p.details.product,
    Budget: p.details.budget,
    Message: p.details.message,
  }
  return Object.fromEntries(Object.entries(fields).filter(([, v]) => v))
}

async function postJson(url, body) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok || data.success === false) throw new Error(data.message || `Request failed (${res.status})`)
  return data
}

export async function submitLead(formType, values) {
  if (config.web3formsKey) {
    const title = formTitles[formType] ?? 'New website enquiry'
    return postJson(WEB3FORMS_URL, {
      access_key: config.web3formsKey,
      subject: `${title} — ${values.fullName?.trim() || 'Website visitor'}`,
      from_name: 'Nexus Tech website',
      replyto: values.email?.trim(),
      ...toEmailFields(formType, values),
    })
  }
  if (config.leadEndpoint) return postJson(config.leadEndpoint, toLeadPayload(formType, values))
  throw new NoFormServiceError()
}

export async function submitApplication(values, file) {
  if (!integrations.careers) throw new NoFormServiceError()
  const data = new FormData()
  Object.entries(values).forEach(([k, v]) => data.append(k, v ?? ''))
  if (file) data.append('resume', file)
  const res = await fetch(config.careersEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
  if (!res.ok) throw new Error(`Request failed (${res.status})`)
  return res.json().catch(() => ({}))
}

/** Plain-text version of an enquiry, used for the email hand-off. */
export function leadToText(values, labels) {
  return Object.entries(labels)
    .filter(([key]) => values[key])
    .map(([key, label]) => `${label}: ${values[key]}`)
    .join('\n')
}
