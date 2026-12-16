/**
 * NexEdge Systems products. To launch a new product, add an object here —
 * the Products page, navigation and sitemap pick it up automatically.
 * Set `page` to a custom route if the product has a dedicated landing page.
 *
 * Feature list for NEXCRM is limited to capabilities confirmed by the
 * NexEdge Systems team. Add `planned: true` to any future capability so the UI
 * labels it as planned rather than available.
 */
export const products = [
  {
    slug: 'nexcrm',
    name: 'NEXCRM',
    category: 'Real Estate CRM',
    icon: 'Building2',
    featured: true,
    tagline: 'Smarter CRM. Better Business Management.',
    positioning: 'Manage Your Real Estate Business Smarter.',
    description:
      'NEXCRM is a real estate-focused CRM designed to help businesses manage leads, customers, properties, sales pipelines, follow-ups and operations from one platform.',
    featuresHeading: 'Everything a real estate sales team works with, in one place.',
    highlights: ['Lead Management', 'Sales Pipeline', 'Property Management', 'Follow-ups & Activities', 'Site Visits', 'Business Analytics'],
    features: [
      { title: 'Lead Management', icon: 'Inbox', text: 'Capture and organise every enquiry in one place so no potential buyer is missed.' },
      { title: 'Customer Management', icon: 'Contact', text: 'Keep a complete record of each customer and their interactions with your team.' },
      { title: 'Property Management', icon: 'House', text: 'Maintain your property and project information in a single, organised system.' },
      { title: 'Sales Pipeline', icon: 'Kanban', text: 'See every opportunity by stage and move deals forward with clarity.' },
      { title: 'Lead Status Management', icon: 'Tags', text: 'Track where each lead stands, from new enquiry to closed.' },
      { title: 'Follow-up Management', icon: 'BellRing', text: 'Plan follow-ups so conversations continue at the right time.' },
      { title: 'Activity Management', icon: 'ListChecks', text: 'Log calls, meetings and tasks against the right lead or customer.' },
      { title: 'Site Visit Management', icon: 'CalendarCheck', text: 'Schedule and track property site visits for your prospects.' },
      { title: 'Communication Management', icon: 'MessagesSquare', text: 'Keep communication with leads and customers organised alongside their records.' },
      { title: 'Business Analytics', icon: 'ChartPie', text: 'Understand pipeline and team activity through clear dashboards.' },
      { title: 'Team Management', icon: 'UsersRound', text: 'Organise your sales team and manage who works on which leads.' },
    ],
    benefits: [
      { title: 'One platform', text: 'Leads, customers, properties and pipeline in a single system instead of scattered tools.' },
      { title: 'Consistent follow-up', text: 'Follow-ups and site visits planned and visible, not left to memory.' },
      { title: 'Management visibility', text: 'Leaders see pipeline and team activity without chasing updates.' },
      { title: 'Built for real estate', text: 'Designed around how property sales actually work, not adapted from a generic CRM.' },
    ],
    audience: [
      { title: 'Real estate developers', text: 'Managing project sales and inventory across launches.' },
      { title: 'Brokers & agencies', text: 'Handling high enquiry volumes and multiple properties.' },
      { title: 'Sales teams', text: 'Who need a clear daily view of leads, follow-ups and visits.' },
      { title: 'Business owners', text: 'Who want visibility into sales performance and operations.' },
    ],
    screens: [
      { key: 'pipeline', label: 'Sales pipeline' },
      { key: 'leads', label: 'Lead management' },
      { key: 'properties', label: 'Property management' },
      { key: 'visits', label: 'Site visits' },
      { key: 'analytics', label: 'Analytics' },
    ],
  },
]

export const getProduct = (slug) => products.find((p) => p.slug === slug)

/**
 * Product solutions — ready-to-deliver offerings shown alongside NEXCRM.
 * They also appear in the contact form's "Service Required" list.
 */
export const productSolutions = [
  {
    slug: 'shopify-development',
    name: 'Shopify Website Development',
    short: 'Shopify Stores',
    icon: 'ShoppingBag',
    visual: 'shopify',
    tagline: 'Online stores that look great and are ready to sell.',
    points: ['Custom store design', 'Products & collections setup', 'Payments & shipping setup', 'Apps & integrations'],
  },
  {
    slug: 'meta-integrations',
    name: 'Meta Integrations',
    short: 'Meta Integrations',
    icon: 'Share2',
    visual: 'meta',
    tagline: 'Connect Facebook, Instagram and WhatsApp to your business systems.',
    points: ['WhatsApp Business messaging', 'Facebook & Instagram lead forms', 'Meta Pixel & Conversions API', 'Leads synced to your CRM'],
  },
  {
    slug: 'chatbot-development',
    name: 'User-Centric Chatbot Development',
    short: 'Chatbots',
    icon: 'Bot',
    visual: 'chatbot',
    tagline: 'Chatbots designed around the questions your customers actually ask.',
    points: ['Website & WhatsApp chat', 'Instant answers to common questions', 'Smooth hand-over to your team', 'Lead capture into your CRM'],
  },
]

export const getProductSolution = (slug) => productSolutions.find((p) => p.slug === slug)
