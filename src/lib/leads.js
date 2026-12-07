import { config, integrations } from '../config'

/**
 * Lead submission layer.
 *
 * All enquiry forms go through this module, so connecting the website to
 * an Express API or to NEXCRM later only requires setting
 * VITE_LEAD_ENDPOINT (and, if needed, adapting `toLeadPayload`).
 *
 * When no endpoint is configured the functions throw a `DemoModeError`
 * so the UI can tell the visitor plainly that nothing was sent.
 */
export class DemoModeError extends Error {
  constructor() {
    super('Form service not configured')
    this.name = 'DemoModeError'
  }
}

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

export async function submitLead(formType, values) {
  if (!integrations.leads) throw new DemoModeError()
  const res = await fetch(config.leadEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(toLeadPayload(formType, values)),
  })
  if (!res.ok) throw new Error(`Request failed (${res.status})`)
  return res.json().catch(() => ({}))
}

export async function submitApplication(values, file) {
  if (!integrations.careers) throw new DemoModeError()
  const data = new FormData()
  Object.entries(values).forEach(([k, v]) => data.append(k, v ?? ''))
  if (file) data.append('resume', file)
  const res = await fetch(config.careersEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
  if (!res.ok) throw new Error(`Request failed (${res.status})`)
  return res.json().catch(() => ({}))
}

/** Plain-text version of an enquiry, used for the email fallback in demo mode. */
export function leadToText(values, labels) {
  return Object.entries(labels)
    .filter(([key]) => values[key])
    .map(([key, label]) => `${label}: ${values[key]}`)
    .join('\n')
}
