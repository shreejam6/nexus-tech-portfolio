/**
 * Industry solutions. Add a new object to launch a new industry page —
 * routes, navigation, sitemap and cards all read from this list.
 */
export const industries = [
  {
    slug: 'real-estate',
    title: 'Real Estate',
    icon: 'Building2',
    short: 'Real estate CRM, lead management, property management, sales pipelines and automation.',
    intro:
      'Real estate sales depend on speed and follow-through. Enquiries arrive from many channels, buyers need several conversations and site visits before deciding, and inventory changes constantly. We build technology that keeps developers, brokers and sales teams organised from the first enquiry to the final booking.',
    challenges: [
      'Leads arriving from portals, campaigns, calls and walk-ins with no single record',
      'Follow-ups and site visits tracked in notebooks or personal phones',
      'Limited visibility into which projects and sources are actually converting',
      'Property availability and pricing information that is hard to keep current',
    ],
    solutions: [
      { title: 'Real estate CRM', text: 'One system for leads, customers, properties and the full sales pipeline — including our own product, NEXCRM.' },
      { title: 'Lead capture & routing', text: 'Enquiries from your website and campaigns captured automatically and assigned to the right person.' },
      { title: 'Site visit management', text: 'Schedule, track and record the outcome of every site visit.' },
      { title: 'Sales dashboards', text: 'Pipeline, follow-up and team views that management can rely on.' },
    ],
    features: ['Lead management', 'Property inventory', 'Sales pipeline stages', 'Follow-up reminders', 'Site visit scheduling', 'Team management'],
    benefits: ['Fewer missed enquiries', 'Consistent follow-up discipline', 'Clear pipeline visibility', 'Better coordination across sales teams'],
    useCases: ['Residential project sales teams', 'Brokerage and channel partner networks', 'Commercial leasing teams'],
    relatedServices: ['crm-development', 'business-process-automation', 'website-development', 'dashboard-development'],
    relatedProduct: 'nexcrm',
  },
  {
    slug: 'education',
    title: 'Education & Coaching',
    icon: 'GraduationCap',
    short: 'Student management, admission CRM, fee management, learning platforms and communication systems.',
    intro:
      'Institutes and coaching centres manage hundreds of enquiries, admissions, batches, fees and parent conversations — often across several branches. We help education businesses replace scattered registers and spreadsheets with connected systems that save staff time and improve the student experience.',
    challenges: [
      'Admission enquiries handled manually during peak seasons',
      'Fee tracking and reminders managed in spreadsheets',
      'Fragmented communication with students and parents',
      'No consolidated view across batches, courses or branches',
    ],
    solutions: [
      { title: 'Admission CRM', text: 'Capture, track and convert enquiries with a clear admissions pipeline.' },
      { title: 'Student management', text: 'Student records, batches, attendance and progress in one place.' },
      { title: 'Fee management', text: 'Fee schedules, receipts and automated reminders.' },
      { title: 'Learning & communication', text: 'Portals and notification systems that keep students and parents informed.' },
    ],
    features: ['Enquiry & admission tracking', 'Student records', 'Batch & course management', 'Fee schedules & reminders', 'Parent communication', 'Branch-level reporting'],
    benefits: ['Faster admission handling', 'Less administrative workload', 'Better parent and student communication', 'Clear view of enrolments and collections'],
    useCases: ['Coaching institutes', 'Training academies', 'Schools and colleges', 'Multi-branch education groups'],
    relatedServices: ['crm-development', 'web-application-development', 'business-process-automation', 'mobile-application-development'],
  },
  {
    slug: 'business',
    title: 'Business & Enterprises',
    icon: 'Briefcase',
    short: 'Business automation, ERP systems, reporting dashboards and workflow management.',
    intro:
      'As businesses grow, the tools that worked for a small team start to slow everyone down. We help small, medium and established businesses bring structure to operations — connecting departments, automating routine work and giving leadership reliable information.',
    challenges: [
      'Operations spread across disconnected tools and spreadsheets',
      'Manual approvals and hand-offs that create delays',
      'Reports that take days to prepare and are quickly out of date',
      'Software that cannot keep pace with business growth',
    ],
    solutions: [
      { title: 'Business automation', text: 'Workflows, approvals and notifications that run without constant follow-up.' },
      { title: 'ERP-style systems', text: 'Custom modules for operations, inventory, purchasing or HR, built around your processes.' },
      { title: 'Reporting dashboards', text: 'Department and leadership dashboards with live data.' },
      { title: 'Workflow management', text: 'Task, request and approval systems with clear accountability.' },
    ],
    features: ['Workflow automation', 'Custom operational modules', 'Approvals & notifications', 'Role-based access', 'Management dashboards', 'System integrations'],
    benefits: ['Less manual work', 'Faster decisions', 'Consistent processes across teams', 'A technology foundation that scales'],
    useCases: ['Service companies', 'Manufacturers and distributors', 'Professional firms', 'Multi-location businesses'],
    relatedServices: ['business-process-automation', 'custom-software-development', 'dashboard-development', 'api-integrations'],
  },
  {
    slug: 'ecommerce',
    title: 'E-commerce & Retail',
    icon: 'ShoppingBag',
    short: 'E-commerce platforms, inventory workflows, integrations and analytics.',
    intro:
      'Retail and e-commerce businesses run on many moving parts — storefronts, inventory, payments, fulfilment and customer service. We build and connect the systems behind them so stock, orders and data stay accurate across every channel.',
    challenges: [
      'Inventory that does not match across store, warehouse and website',
      'Orders and payments managed across several disconnected tools',
      'Limited insight into which products and channels perform best',
      'Manual effort in order processing and customer updates',
    ],
    solutions: [
      { title: 'E-commerce platforms', text: 'Custom storefronts and ordering experiences designed for conversion.' },
      { title: 'Inventory workflows', text: 'Stock tracking and synchronisation across locations and channels.' },
      { title: 'Integrations', text: 'Payment gateways, logistics, accounting and messaging connected end to end.' },
      { title: 'Retail analytics', text: 'Sales, product and customer reporting in one dashboard.' },
    ],
    features: ['Product catalogue management', 'Inventory sync', 'Payment integration', 'Order workflows', 'Customer notifications', 'Sales analytics'],
    benefits: ['Accurate stock across channels', 'Less manual order handling', 'Better product decisions', 'A smoother customer experience'],
    useCases: ['Online-first brands', 'Retail chains', 'Wholesale and distribution', 'Direct-to-consumer businesses'],
    relatedServices: ['website-development', 'api-integrations', 'data-analytics', 'business-process-automation'],
  },
  {
    slug: 'startups',
    title: 'Startups',
    icon: 'Rocket',
    short: 'MVP development, scalable applications, product development and technology consulting.',
    intro:
      'Startups need to move quickly without building on a foundation they will regret. We work with founders to turn ideas into focused MVPs, then evolve them into scalable products — with honest technology advice along the way.',
    challenges: [
      'Turning an idea into a clear, buildable product scope',
      'Limited time and budget to reach a first launch',
      'Early technical decisions that limit future scale',
      'No in-house technology team in the early stages',
    ],
    solutions: [
      { title: 'MVP development', text: 'A focused first version that proves the core idea with real users.' },
      { title: 'Product development', text: 'Iterative releases guided by feedback and priorities.' },
      { title: 'Scalable architecture', text: 'Technology choices that support growth without rewrites.' },
      { title: 'Technology consulting', text: 'Scoping, architecture reviews and technical planning.' },
    ],
    features: ['Product scoping workshops', 'Clickable prototypes', 'MVP builds', 'Cloud deployment', 'Analytics & feedback loops', 'Ongoing product iteration'],
    benefits: ['Faster path to launch', 'Clear product priorities', 'Foundations built to scale', 'A long-term technology partner'],
    useCases: ['Pre-launch founders', 'Early-stage SaaS products', 'Marketplaces and platforms', 'Innovation teams inside established companies'],
    relatedServices: ['web-application-development', 'ui-ux-design', 'mobile-application-development', 'custom-software-development'],
  },
]

export const getIndustry = (slug) => industries.find((i) => i.slug === slug)
