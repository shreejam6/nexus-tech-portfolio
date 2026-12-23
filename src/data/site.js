/**
 * Company-wide content and contact details.
 *
 * Everything marked PLACEHOLDER must be replaced before launch.
 * This file is plain data (no imports, no env access) so it can also be
 * read by build scripts (sitemap) and later be sourced from a CMS.
 */
export const site = {
  name: 'NexEdge Systems',
  legalName: 'NexEdge Systems', // PLACEHOLDER: registered company name
  tagline: "We Build What's Next.",
  subTagline: 'Technology. Innovation. Possibilities.',
  closingLine: 'Build the future. Build with Nexus.',
  message: "We don't just build software. We build solutions that move businesses forward.",
  description:
    'NexEdge Systems is a technology and software development company helping businesses innovate, automate and grow through custom software, CRM systems, automation, integrations and data analytics.',

  // Production domain (also used for canonical URLs and sitemap.xml)
  url: 'https://nexustech-tau.vercel.app',

  contact: {
    email: 'admin@nexus-tech.co.in',
    phones: [
      { name: 'Sales', display: '+91 91689 46655', href: '+919168946655' },
      { name: 'Tech', display: '+91 86686 47605', href: '+918668647605' },
    ],
    // WhatsApp chat goes to the Sales number (international format, digits only)
    whatsapp: '919168946655',
    address: ['Pune, Maharashtra'],
    hours: '24/7 — all days of the week',
  },

  // Founders, shown in the About section and in the structured data for Google.
  // photo (optional): path under /public, e.g. '/team/tanmay.jpg'. Initials show until one is added.
  founders: [
    {
      name: 'Tanmay Deshpande',
      role: 'Co-founder · Technology',
      focus: 'Leads technology at NexEdge Systems: how our software is designed, built and delivered.',
      linkedin: 'https://www.linkedin.com/in/tanmay-deshpande-02214b2bb/',
      photo: '/team/tanmay-deshpande.jpg',
    },
    {
      name: 'Shreekrishna Jamakhandikar',
      role: 'Co-founder · Business & Sales',
      focus: 'Leads business and sales: client conversations, project scoping and partnerships.',
      linkedin: 'https://www.linkedin.com/in/shreekrishna-jamakhandikar-17b9b525a/',
      photo: '/team/shreekrishna-jamakhandikar.jpg',
    },
  ],

  social: {
    linkedin: 'https://www.linkedin.com/company/nexus-tech-pune/',
    instagram: '', // add the Instagram page URL here to show the icon in the footer
  },
}
