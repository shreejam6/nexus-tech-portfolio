/**
 * Search-focused service landing pages (/services/<slug>).
 *
 * Plain data (no JSX) so it is shared by the React pages and by the
 * build-time scripts that pre-render HTML and generate sitemap.xml.
 * Page body content comes from services.js / products.js; this file adds
 * the search title, meta description, H1 and FAQs for each page.
 */
import { services } from './services.js'
import { productSolutions } from './products.js'

export const CITY = 'Pune'

/** Shared answers, phrased without promises we can't back up. */
const costFaq = (name) => ({
  q: `How much does ${name.toLowerCase()} cost?`,
  a: 'It depends on the scope: the number of features, users, integrations and screens involved. After a short introductory call we share a clear proposal with the scope, timeline and cost before any work starts.',
})
const startFaq = {
  q: 'How do we get started?',
  a: 'Send an enquiry through the contact form or call us. We review your requirements, set up an introductory conversation to understand your business, and then propose a recommended solution, scope and next steps.',
}
const locationFaq = {
  q: 'Where is NexEdge Systems based?',
  a: 'NexEdge Systems is based in Pune, Maharashtra. You can reach the team by phone or at admin@nexus-tech.co.in.',
}

/** Per-page search metadata and one service-specific FAQ. */
const meta = {
  'custom-software-development': {
    title: 'Custom Software Development Company in Pune',
    h1: 'Custom Software Development in Pune',
    description: 'NexEdge Systems builds custom software in Pune — business applications, portals and workflow tools designed around how your business actually works.',
    faq: {
      q: 'When is custom software better than an off-the-shelf tool?',
      a: 'When generic tools do not fit how your team works, when critical processes still run on spreadsheets, or when several disconnected systems hold duplicated data. Custom software is built around your processes instead of forcing you to adapt to a tool.',
    },
  },
  'crm-development': {
    title: 'Custom CRM Development Company in Pune',
    h1: 'Custom CRM Development in Pune',
    description: 'Custom CRM software development in Pune: lead capture, sales pipelines, follow-up reminders and dashboards built around your sales process.',
    faq: {
      q: 'Can you move our existing leads into the new CRM?',
      a: 'Yes. Data import and migration is part of our CRM work, so leads and customer records from spreadsheets or your current tools can be brought into the new system.',
    },
  },
  'website-development': {
    title: 'Website Development Company in Pune',
    h1: 'Website Development in Pune',
    description: 'Professional website development in Pune: fast, responsive corporate websites and landing pages with technical SEO and enquiry forms ready for your CRM.',
    faq: {
      q: 'Will the website work on mobile and be ready for Google?',
      a: 'Yes. Websites are built responsive for phones, tablets and desktops, with technical SEO foundations, performance optimisation and analytics set up from the start.',
    },
  },
  'web-application-development': {
    title: 'Web Application Development in Pune',
    h1: 'Web Application Development in Pune',
    description: 'Secure web application development in Pune — customer and employee portals, SaaS products and admin dashboards with multi-user access.',
    faq: {
      q: 'What is the difference between a website and a web application?',
      a: 'A website mainly presents information. A web application lets people log in and get work done — manage bookings, share documents, approve requests or view dashboards — with secure accounts and permissions.',
    },
  },
  'mobile-application-development': {
    title: 'Mobile App Development Company in Pune',
    h1: 'Mobile App Development in Pune',
    description: 'Mobile app development in Pune: cross-platform apps for customers and field teams, connected to your business systems, with app store submission support.',
    faq: {
      q: 'Do you build apps for both Android and iPhone?',
      a: 'Yes. We use cross-platform development, so one app can run on both Android and iOS, and we support you with app store submission.',
    },
  },
  'business-process-automation': {
    title: 'Business Process Automation Services in Pune',
    h1: 'Business Process Automation in Pune',
    description: 'Business process automation in Pune: automated workflows, lead assignment, scheduled reports, reminders and document generation to cut manual work.',
    faq: {
      q: 'Which tasks are good candidates for automation?',
      a: 'Repetitive, rule-based work: assigning new enquiries, generating invoices or quotations, sending payment or fee reminders, and delivering daily or weekly summary reports.',
    },
  },
  'api-integrations': {
    title: 'API Integration Services in Pune',
    h1: 'API & Third-Party Integration Services in Pune',
    description: 'API integration services in Pune: connect your CRM, payment gateways, messaging, email and accounting platforms with REST APIs, webhooks and data sync.',
    faq: {
      q: 'Which systems can you connect?',
      a: 'Business applications and third-party platforms such as payment gateways, messaging and email services, and accounting software — using REST APIs, webhooks and data synchronisation.',
    },
  },
  'ui-ux-design': {
    title: 'UI/UX Design Services in Pune',
    h1: 'UI/UX Design Services in Pune',
    description: 'UI/UX design in Pune: user flows, wireframes, prototypes, interface design and design systems that make software clear and easy to use.',
    faq: {
      q: 'Can you redesign an existing application?',
      a: 'Yes. Redesigning an internal tool or product to make it clearer and improve adoption is one of the typical projects, alongside designing new products before development.',
    },
  },
  'data-analytics': {
    title: 'Data Analytics & BI Services in Pune',
    h1: 'Data Analytics & Business Intelligence in Pune',
    description: 'Data analytics and BI services in Pune: bring data from multiple sources together into reports, visualisations and automated, scheduled reporting.',
    faq: {
      q: 'Our data is spread across several tools. Can you still help?',
      a: 'Yes. Consolidating data from multiple sources is usually the first step, followed by agreeing key metric definitions with your team and building reports on top.',
    },
  },
  'dashboard-development': {
    title: 'Dashboard Development Services in Pune',
    h1: 'Dashboard Development in Pune',
    description: 'Custom dashboard development in Pune: live business dashboards for management and teams with filters, drill-downs, exports and role-based views.',
    faq: {
      q: 'Can dashboards show live data from our existing systems?',
      a: 'Yes. Dashboards connect to your systems for live data, and can also be embedded inside applications you already use.',
    },
  },
  'shopify-development': {
    title: 'Shopify Website Development in Pune',
    h1: 'Shopify Website Development in Pune',
    description: 'Shopify store development in Pune: custom store design, product and collection setup, payments, shipping and app integrations — ready to sell.',
    faq: {
      q: 'Can you set up payments and shipping on the store?',
      a: 'Yes. Payment and shipping setup is part of every Shopify store we build, along with product and collection setup and the apps your store needs.',
    },
  },
  'meta-integrations': {
    title: 'Meta Integrations: WhatsApp, Facebook & Instagram',
    h1: 'Meta Integrations for WhatsApp, Facebook & Instagram',
    description: 'Meta integrations in Pune: WhatsApp Business messaging, Facebook and Instagram lead forms, Meta Pixel and Conversions API, with leads synced to your CRM.',
    faq: {
      q: 'Can leads from Facebook and Instagram ads go straight into our CRM?',
      a: 'Yes. Lead forms from Facebook and Instagram can be connected so new leads are synced into your CRM automatically instead of being downloaded by hand.',
    },
  },
  'chatbot-development': {
    title: 'Chatbot Development Company in Pune',
    h1: 'Chatbot Development in Pune',
    description: 'User-centric chatbot development in Pune for your website and WhatsApp: instant answers, lead capture into your CRM and smooth hand-over to your team.',
    faq: {
      q: 'What happens when the chatbot cannot answer a question?',
      a: 'The chatbot hands the conversation over to your team, so customers are never stuck. Contact details and enquiries captured along the way go into your CRM.',
    },
  },
}

/** Body content for the product solutions (services.js already has it for services). */
const solutionContent = {
  'shopify-development': {
    overview: 'A Shopify store is often the fastest way to start selling online. We design and set up your store so it looks like your brand, is easy for customers to browse and buy from, and is ready to take orders from day one.',
    problems: [
      'Selling through social media and chat, with orders tracked by hand',
      'A store that looks generic and does not reflect your brand',
      'Payments, shipping or taxes that were never set up properly',
      'Products and collections that are hard for customers to browse',
    ],
    capabilities: ['Shopify store setup', 'Theme customisation', 'Product & collection structure', 'Payments & shipping', 'Shopify apps', 'Analytics setup'],
    useCases: [
      'A new online store for a retail or D2C brand',
      'Moving an existing catalogue onto Shopify',
      'Connecting a Shopify store with your other business tools',
    ],
    industries: ['ecommerce', 'startups', 'business'],
  },
  'meta-integrations': {
    overview: 'Many enquiries start on Facebook, Instagram or WhatsApp. We connect these Meta channels to your business systems so leads and conversations are captured automatically and your marketing can be measured properly.',
    problems: [
      'Leads from Facebook and Instagram ads downloaded and copied by hand',
      'WhatsApp enquiries scattered across personal phones',
      'Ad performance that cannot be measured reliably',
      'Slow follow-up because new leads are noticed late',
    ],
    capabilities: ['WhatsApp Business Platform', 'Facebook & Instagram lead ads', 'Meta Pixel', 'Conversions API', 'Webhooks', 'CRM integration'],
    useCases: [
      'Sending lead-ad enquiries straight into a real estate or admissions CRM',
      'WhatsApp updates and reminders sent from your business systems',
      'Accurate conversion tracking for Meta ad campaigns',
    ],
    industries: ['real-estate', 'education', 'ecommerce', 'business'],
  },
  'chatbot-development': {
    overview: 'Customers expect quick answers. We design chatbots around the questions your customers actually ask, so they get instant, useful replies on your website or WhatsApp — and are handed to your team when a person is needed.',
    problems: [
      'The same questions answered manually again and again',
      'Website visitors leaving without getting an answer',
      'Enquiries outside office hours going unanswered',
      'Chat conversations that never reach your CRM',
    ],
    capabilities: ['Conversation design', 'Website chat', 'WhatsApp chat', 'FAQ & knowledge setup', 'Human hand-over', 'CRM lead capture'],
    useCases: [
      'Answering project, pricing or availability questions on a real estate website',
      'Handling course and admission questions for an institute',
      'Order and product questions for an online store',
    ],
    industries: ['real-estate', 'education', 'ecommerce', 'business'],
  },
}

const fromService = (s) => ({
  slug: s.slug,
  name: s.title,
  shortName: s.homeTitle ?? s.title,
  icon: s.icon,
  summary: s.short,
  overview: s.overview,
  problems: s.problems,
  deliverables: s.deliverables,
  capabilities: s.capabilities,
  useCases: s.useCases,
  industries: s.industries,
  kind: 'service',
})

const fromSolution = (p) => ({
  slug: p.slug,
  name: p.name,
  shortName: p.short,
  icon: p.icon,
  summary: p.tagline,
  deliverables: p.points,
  ...solutionContent[p.slug],
  kind: 'solution',
})

/** Every service landing page, in menu order. */
export const servicePages = [...services.map(fromService), ...productSolutions.map(fromSolution)].map((p) => {
  const m = meta[p.slug]
  return {
    ...p,
    path: `/services/${p.slug}`,
    seoTitle: m.title,
    h1: m.h1,
    description: m.description,
    faqs: [m.faq, costFaq(p.name), startFaq, locationFaq],
  }
})

export const getServicePage = (slug) => servicePages.find((p) => p.slug === slug)

/** Home page search metadata. */
export const homeSeo = {
  title: 'NexEdge Systems | Software, Website & App Development Company in Pune',
  description:
    'NexEdge Systems is a software development company in Pune building websites, web and mobile apps, custom CRM software, business automation, API integrations, Shopify stores and chatbots.',
}
