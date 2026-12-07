/**
 * Runtime integration settings, read from Vite environment variables.
 * Copy `.env.example` to `.env` and fill in the values you have.
 * Any integration left empty stays switched off — the UI then says so
 * honestly instead of pretending the feature works.
 */
const env = import.meta.env

export const config = {
  /** Endpoint that accepts JSON enquiries (your Express API, NEXCRM, Formspree, etc.). */
  leadEndpoint: env.VITE_LEAD_ENDPOINT || '',
  /** Endpoint that accepts multipart job applications (with resume). */
  careersEndpoint: env.VITE_CAREERS_ENDPOINT || '',
  /** WhatsApp number in international format, digits only, e.g. 919800000000. */
  whatsappNumber: (env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, ''),
  /** Google Analytics 4 measurement ID, e.g. G-XXXXXXX. */
  gaMeasurementId: env.VITE_GA_MEASUREMENT_ID || '',
  /** Meta Pixel ID. */
  metaPixelId: env.VITE_META_PIXEL_ID || '',
}

export const integrations = {
  leads: Boolean(config.leadEndpoint),
  careers: Boolean(config.careersEndpoint),
  whatsapp: Boolean(config.whatsappNumber),
}

export function whatsappLink(message = "Hello Nexus Tech, I'd like to discuss a project.") {
  if (!integrations.whatsapp) return null
  return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`
}
