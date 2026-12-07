/**
 * Portfolio entries.
 *
 * `type` must honestly describe each entry:
 *   - 'client'   Completed client project (only add with the client’s permission)
 *   - 'internal' Built by Nexus Tech for its own use or as its own product
 *   - 'concept'  Concept demonstration showing how we would approach a problem
 *
 * `results` must only contain verified outcomes. Leave it empty otherwise.
 * `visual` selects an illustrative preview (see components/visuals/ProjectVisual.jsx).
 */
export const projectTypes = {
  client: { label: 'Client project', description: 'Completed for a client.' },
  internal: { label: 'Internal product', description: 'Built by Nexus Tech.' },
  concept: { label: 'Concept demonstration', description: 'Illustrates our approach — not a client engagement.' },
}

export const projectCategories = ['CRM Development', 'Custom Software', 'Website Development', 'Business Automation', 'Analytics & Dashboards']

export const projects = [
  {
    slug: 'nexcrm-real-estate-crm',
    title: 'NEXCRM — Real Estate CRM',
    type: 'internal',
    category: 'CRM Development',
    industry: 'Real Estate',
    visual: 'crm',
    summary: 'Our own CRM product for real estate businesses, covering leads, customers, properties, pipelines, follow-ups and site visits.',
    overview:
      'NEXCRM is Nexus Tech’s first software product: a CRM built specifically for real estate sales teams, bringing leads, customers, properties and the sales pipeline into one platform.',
    challenge:
      'Real estate teams commonly manage enquiries, follow-ups and site visits across spreadsheets, notebooks and personal phones. That makes it hard to respond quickly, follow up consistently and give management an accurate picture of the pipeline.',
    solution:
      'A focused real estate CRM with lead and customer management, property management, a stage-based sales pipeline, follow-up and activity tracking, site visit management, communication records, team management and business analytics.',
    technologies: ['React', 'Node.js', 'REST APIs', 'Relational database'],
    results: [],
    link: '/products/nexcrm',
  },
  {
    slug: 'nexus-tech-corporate-website',
    title: 'Nexus Tech Corporate Website',
    type: 'internal',
    category: 'Website Development',
    industry: 'Technology',
    visual: 'website',
    summary: 'This website: a fast, SEO-ready React platform with data-driven pages for services, industries, products and insights.',
    overview:
      'The Nexus Tech website is built as a content platform rather than a static brochure — every service, industry, product and portfolio entry is rendered from structured data, ready to move into a CMS.',
    challenge:
      'A new technology company needs a website that communicates a broad offering clearly, generates enquiries and can grow with new products and industries without being redesigned.',
    solution:
      'A React and Vite single-page application with reusable components, data-driven routing, per-page SEO metadata, accessible forms with validation and an enquiry layer prepared for CRM integration.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router'],
    results: [],
  },
  {
    slug: 'admission-enquiry-crm',
    title: 'Admission Enquiry CRM',
    type: 'concept',
    category: 'CRM Development',
    industry: 'Education & Coaching',
    visual: 'education',
    summary: 'A concept admissions pipeline for coaching institutes: enquiry capture, counsellor follow-ups and batch allocation.',
    overview:
      'A concept demonstration showing how an institute could manage admission enquiries from first contact to enrolment in a single system.',
    challenge:
      'During admission season, institutes receive enquiries through calls, walk-ins, forms and messages. Without a shared system, counsellors lose track of follow-ups and management cannot see conversion by course or source.',
    solution:
      'Proposed: a lightweight admission CRM with an enquiry pipeline, counsellor assignment, follow-up reminders, course and batch mapping, and an admissions dashboard.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'REST APIs'],
    results: [],
  },
  {
    slug: 'operations-workflow-automation',
    title: 'Operations Workflow Automation',
    type: 'concept',
    category: 'Business Automation',
    industry: 'Small & Medium Businesses',
    visual: 'automation',
    summary: 'A concept automation layer that routes requests, collects approvals and generates documents without manual hand-offs.',
    overview:
      'A concept demonstration of how a growing business could automate the routine steps between receiving a request and completing it.',
    challenge:
      'In many SMEs, requests move between people by email and messages. Approvals stall, documents are prepared by hand and nobody has a clear view of what is pending.',
    solution:
      'Proposed: a rules-based workflow engine that assigns requests, collects approvals, generates documents and sends notifications, with a status board for managers.',
    technologies: ['Node.js', 'Express', 'Scheduled jobs', 'Email services'],
    results: [],
  },
  {
    slug: 'retail-sales-analytics-dashboard',
    title: 'Retail Sales Analytics Dashboard',
    type: 'concept',
    category: 'Analytics & Dashboards',
    industry: 'E-commerce & Retail',
    visual: 'analytics',
    summary: 'A concept dashboard combining store, online and inventory data into one view of products, channels and stock.',
    overview:
      'A concept demonstration of a unified retail dashboard for owners and category managers.',
    challenge:
      'Retailers selling in-store and online often have sales, stock and customer data in separate systems, making it slow to answer simple questions about what is selling and where.',
    solution:
      'Proposed: data pipelines that consolidate sales and inventory sources, with dashboards for product, category, channel and stock performance.',
    technologies: ['SQL', 'Data pipelines', 'React', 'Charting'],
    results: [],
  },
  {
    slug: 'startup-mvp-platform',
    title: 'Startup MVP Platform',
    type: 'concept',
    category: 'Custom Software',
    industry: 'Startups',
    visual: 'mvp',
    summary: 'A concept MVP blueprint: a focused web application with authentication, core workflow, admin panel and analytics.',
    overview:
      'A concept demonstration of how we structure an MVP so founders can launch quickly and scale without a rewrite.',
    challenge:
      'Founders need to validate an idea quickly with limited budget, but early shortcuts in architecture often become expensive to undo after launch.',
    solution:
      'Proposed: a modular application foundation — authentication, one core workflow done well, an admin panel and product analytics — deployed to the cloud and ready to extend.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Cloud hosting'],
    results: [],
  },
]

export const getProject = (slug) => projects.find((p) => p.slug === slug)
