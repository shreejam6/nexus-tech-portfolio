/**
 * Runtime integration settings, read from Vite environment variables.
 * Copy `.env.example` to `.env` and fill in the values you have.
 * Any integration left empty stays switched off and the site falls back
 * to email / phone links instead.
 */
import { site } from './data/site.js'

const env = import.meta.env

export const config = {
  /** Web3Forms access key (free) — enquiries are emailed to you. No backend needed. */
  web3formsKey: env.VITE_WEB3FORMS_KEY || '',
  /** Or: your own endpoint that accepts JSON enquiries (Express API, NEXCRM, etc.). */
  leadEndpoint: env.VITE_LEAD_ENDPOINT || '',
  /** WhatsApp number in international format, digits only. Defaults to the Sales number in data/site.js. */
  whatsappNumber: (env.VITE_WHATSAPP_NUMBER || site.contact.whatsapp || '').replace(/\D/g, ''),
  /** Google Analytics 4 measurement ID, e.g. G-XXXXXXX. */
  gaMeasurementId: env.VITE_GA_MEASUREMENT_ID || '',
  /** Meta Pixel ID. */
  metaPixelId: env.VITE_META_PIXEL_ID || '',
}

export const integrations = {
  leads: Boolean(config.web3formsKey || config.leadEndpoint),
  whatsapp: Boolean(config.whatsappNumber),
}

export function whatsappLink(message = "Hello NexEdge Systems, We'd like to discuss a project.") {
  if (!integrations.whatsapp) return null
  return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`
}
