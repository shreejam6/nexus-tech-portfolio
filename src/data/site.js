/**
 * Company-wide content and contact details.
 *
 * Everything marked PLACEHOLDER must be replaced before launch.
 * This file is plain data (no imports, no env access) so it can also be
 * read by build scripts (sitemap) and later be sourced from a CMS.
 */
export const site = {
  name: 'Nexus Tech',
  legalName: 'Nexus Tech', // PLACEHOLDER: registered company name
  tagline: "We Build What's Next.",
  subTagline: 'Technology. Innovation. Possibilities.',
  closingLine: 'Build the future. Build with Nexus.',
  message: "We don't just build software. We build solutions that move businesses forward.",
  description:
    'Nexus Tech is a technology and software development company helping businesses innovate, automate and grow through custom software, CRM systems, automation, integrations and data analytics.',

  // Production domain (also used for canonical URLs and sitemap.xml)
  url: 'https://nexus-tech.co.in',

  contact: {
    email: 'admin@nexus-tech.co.in',
    careersEmail: 'admin@nexus-tech.co.in',
    phones: [
      { name: 'Shreekrishna', display: '+91 91689 46655', href: '+919168946655' },
      { name: 'Tanmay', display: '+91 86686 47605', href: '+918668647605' },
    ],
    address: ['Office address to be confirmed', 'City, Country'], // PLACEHOLDER
    hours: 'Monday – Friday, business hours', // PLACEHOLDER
  },

  social: {
    linkedin: 'https://www.linkedin.com/in/nexus-tech-b42a93454',
    instagram: '', // add the Instagram page URL here to show the icon in the footer
  },
}
