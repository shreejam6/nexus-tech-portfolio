/**
 * schema.org structured data (JSON-LD) that helps Google understand the
 * business and each service page. Plain data — used by the build-time
 * pre-render script (scripts/prerender.mjs).
 */
import { site } from '../data/site.js'
import { homeSeo, servicePages } from '../data/seo.js'
import { projects } from '../data/projects.js'

const ORG_ID = `${site.url}/#organization`

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': ORG_ID,
    name: site.name,
    slogan: site.tagline,
    description: homeSeo.description,
    url: `${site.url}/`,
    logo: `${site.url}/logo/nexedge-systems-logo-4k.png`,
    image: `${site.url}/images/og-image.png`,
    email: site.contact.email,
    telephone: site.contact.phones.map((p) => p.href),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Pune',
      addressRegion: 'Maharashtra',
      addressCountry: 'IN',
    },
    areaServed: { '@type': 'City', name: 'Pune' },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    sameAs: [site.social.linkedin, site.social.instagram].filter(Boolean),
    founder: site.founders.map((f) => ({
      '@type': 'Person',
      name: f.name,
      jobTitle: f.role.replace(' · ', ', '),
      sameAs: [f.linkedin].filter(Boolean),
      ...(f.photo ? { image: `${site.url}${f.photo}` } : {}),
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Software development services',
      itemListElement: servicePages.map((p) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: p.name, url: `${site.url}${p.path}` },
      })),
    },
  }
}

export function servicePageSchema(page) {
  const url = `${site.url}${page.path}`
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: page.name,
      serviceType: page.name,
      description: page.description,
      url,
      areaServed: { '@type': 'City', name: 'Pune' },
      provider: {
        '@type': 'ProfessionalService',
        '@id': ORG_ID,
        name: site.name,
        url: `${site.url}/`,
        telephone: site.contact.phones[0]?.href,
        address: { '@type': 'PostalAddress', addressLocality: 'Pune', addressRegion: 'Maharashtra', addressCountry: 'IN' },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${site.url}/#services` },
        { '@type': 'ListItem', position: 3, name: page.name, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ]
}

/** VideoObject entries for portfolio projects that have a demo video. */
export function projectVideoSchemas() {
  return projects
    .filter((p) => p.video)
    .map((p) => {
      const [m, sec] = p.video.duration.split(':').map(Number)
      return {
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        name: `${p.title} — demo by ${site.name}`,
        description: p.summary,
        thumbnailUrl: `${site.url}${p.video.poster}`,
        contentUrl: `${site.url}${p.video.src}`,
        uploadDate: p.video.uploaded,
        duration: `PT${m}M${sec}S`,
        publisher: { '@id': ORG_ID },
      }
    })
}
