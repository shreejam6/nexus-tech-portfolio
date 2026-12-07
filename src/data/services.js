/**
 * Technology services. Plain, serialisable data (icons are referenced by
 * name) so this list can later be served from a CMS or API unchanged.
 * `featured: true` services appear on the homepage.
 */
export const services = [
  {
    slug: 'custom-software-development',
    title: 'Custom Software Development',
    icon: 'CodeXml',
    featured: true,
    short: 'Tailor-made software solutions designed around specific business requirements.',
    overview:
      'Off-the-shelf software asks your business to adapt to the tool. Custom software does the opposite. We design and build applications around the way your business actually works — your processes, your data and your customers — so technology supports growth instead of limiting it.',
    problems: [
      'Generic tools that do not fit how your team actually works',
      'Critical processes still running on spreadsheets and manual effort',
      'Several disconnected systems holding duplicated, inconsistent data',
      'Licence costs that keep rising without adding real value',
    ],
    deliverables: [
      'Requirement analysis and a clear solution blueprint',
      'Custom web-based business applications',
      'Role-based access, admin panels and audit-friendly records',
      'Documentation, deployment and structured handover',
      'Ongoing maintenance and planned enhancements',
    ],
    capabilities: ['React front-ends', 'Node.js & Express back-ends', 'REST API design', 'Relational databases (PostgreSQL)', 'Authentication & roles', 'Cloud deployment'],
    useCases: [
      'An operations portal for managing orders, approvals and status updates',
      'A quotation, billing or estimation system built around your pricing rules',
      'A vendor or partner management platform',
      'A single workflow tool that replaces a collection of spreadsheets',
    ],
    industries: ['real-estate', 'education', 'business', 'ecommerce', 'startups'],
  },
  {
    slug: 'crm-development',
    title: 'CRM Development',
    icon: 'UsersRound',
    featured: true,
    short: 'Customer relationship management platforms that streamline sales, leads and business operations.',
    overview:
      'A CRM should reflect your sales process, not someone else’s. We build customer relationship management systems that capture every lead, track every conversation and give management a clear, real-time view of the pipeline.',
    problems: [
      'Leads scattered across calls, messages, emails and spreadsheets',
      'Missed follow-ups and no reliable record of customer conversations',
      'Little visibility into pipeline health or team performance',
      'Customer history that leaves the business when an employee does',
    ],
    deliverables: [
      'Lead capture from websites, forms and campaigns',
      'Custom pipelines and lead stages that match your sales process',
      'Follow-up reminders, tasks and activity history',
      'Management dashboards and reports',
      'Role-based access for sales teams and managers',
    ],
    capabilities: ['Lead & contact management', 'Pipeline configuration', 'Tasks & reminders', 'Reporting dashboards', 'Website & form integration', 'Data import & migration'],
    useCases: [
      'Lead and site-visit tracking for real estate sales teams',
      'Admission enquiry management for institutes',
      'B2B sales pipeline for service companies',
      'Customer records and service history for small businesses',
    ],
    industries: ['real-estate', 'education', 'business', 'startups'],
  },
  {
    slug: 'website-development',
    title: 'Website Development',
    icon: 'Globe',
    featured: true,
    short: 'Professional corporate websites, business portals and web applications.',
    overview:
      'Your website is often the first conversation a customer has with your business. We design and develop fast, responsive and search-friendly websites that communicate clearly and turn visitors into enquiries.',
    problems: [
      'An outdated website that no longer reflects the business',
      'Slow pages and a poor experience on mobile devices',
      'Plenty of visitors but very few enquiries',
      'Content that is difficult to update without a developer',
    ],
    deliverables: [
      'Corporate websites and landing pages',
      'Business portals with secure login areas',
      'CMS-ready architecture for blogs, portfolios and updates',
      'Technical SEO foundations and analytics setup',
      'Enquiry forms ready to connect to your CRM',
    ],
    capabilities: ['Responsive design', 'React & Vite', 'Technical SEO', 'Performance optimisation', 'CMS integration', 'Lead capture forms'],
    useCases: [
      'A corporate website for a growing services company',
      'A project microsite for a real estate launch',
      'An institute website with course pages and admission enquiries',
      'A product landing page for a new SaaS offering',
    ],
    industries: ['real-estate', 'education', 'business', 'ecommerce', 'startups'],
  },
  {
    slug: 'web-application-development',
    title: 'Web Application Development',
    icon: 'AppWindow',
    featured: false,
    short: 'Secure, browser-based applications with dashboards, workflows and multi-user access.',
    overview:
      'Web applications give your team and customers secure access to the tools they need from any device. We build browser-based platforms — portals, dashboards and SaaS products — engineered to be reliable today and scalable tomorrow.',
    problems: [
      'Desktop software that is difficult to access outside the office',
      'Customers or partners who need self-service access',
      'Processes that require many people to collaborate on the same data',
      'Product ideas that need a robust, scalable foundation',
    ],
    deliverables: [
      'Customer, partner and employee portals',
      'SaaS-style multi-user applications',
      'Admin dashboards and reporting views',
      'Secure authentication and permissions',
      'Scalable back-end services and APIs',
    ],
    capabilities: ['Single-page applications', 'REST APIs', 'Authentication & authorisation', 'Database design', 'File & document handling', 'Cloud hosting'],
    useCases: [
      'A booking or appointment management system',
      'A client portal for sharing documents and status updates',
      'An internal dashboard for operations teams',
      'The first version of a SaaS product',
    ],
    industries: ['business', 'education', 'startups', 'ecommerce'],
  },
  {
    slug: 'mobile-application-development',
    title: 'Mobile Application Development',
    icon: 'Smartphone',
    featured: false,
    short: 'Mobile apps for customers and field teams, connected to your business systems.',
    overview:
      'When your customers or field teams live on their phones, your business tools should too. We design and develop mobile applications that are simple to use and connected to the systems you already rely on.',
    problems: [
      'Field teams relying on calls, paper and messaging to report work',
      'Customers who expect to interact with your business on mobile',
      'Mobile experiences that are disconnected from back-office data',
    ],
    deliverables: [
      'Cross-platform mobile applications',
      'Mobile UI/UX design',
      'Back-end APIs that connect the app to your systems',
      'Notifications and in-app updates',
      'Support with app store submission',
    ],
    capabilities: ['Cross-platform development', 'API integration', 'Push notifications', 'Device features (camera, location)', 'Secure sign-in', 'Analytics'],
    useCases: [
      'A field-sales app for logging visits and updates',
      'A customer app for bookings, orders or service requests',
      'A companion app for an existing web platform',
    ],
    industries: ['real-estate', 'education', 'ecommerce', 'startups'],
  },
  {
    slug: 'business-process-automation',
    title: 'Business Process Automation',
    homeTitle: 'Business Automation',
    icon: 'Workflow',
    featured: true,
    short: 'Automate repetitive workflows, reduce manual work and improve operational efficiency.',
    overview:
      'Every hour your team spends copying data, chasing approvals or compiling reports is an hour not spent on customers. We map your processes, identify what can be automated and build reliable workflows that run in the background.',
    problems: [
      'Repetitive data entry across multiple tools',
      'Approvals and hand-offs that stall without constant follow-up',
      'Reports compiled by hand every week or month',
      'Errors introduced by manual copying and re-typing',
    ],
    deliverables: [
      'Process mapping and automation opportunities',
      'Automated workflows and rule-based assignments',
      'Scheduled reports and alerts',
      'Automatic document and notification generation',
      'Monitoring so you know when something needs attention',
    ],
    capabilities: ['Workflow design', 'Rules & triggers', 'Scheduled jobs', 'Email & message notifications', 'Document generation', 'System integrations'],
    useCases: [
      'Automatically assigning new enquiries to the right salesperson',
      'Generating invoices, receipts or quotations',
      'Daily or weekly summary reports delivered to management',
      'Payment and fee reminders sent on schedule',
    ],
    industries: ['real-estate', 'education', 'business', 'ecommerce'],
  },
  {
    slug: 'api-integrations',
    title: 'API & Third-Party Integrations',
    homeTitle: 'API & System Integration',
    icon: 'Cable',
    featured: true,
    short: 'Connect existing business applications, third-party platforms and digital systems.',
    overview:
      'Most businesses already use several good tools — they just do not talk to each other. We build integrations and APIs that move data between your systems automatically, creating a single, dependable source of truth.',
    problems: [
      'The same information typed into multiple systems',
      'Business tools that cannot share data',
      'No single source of truth for customers, orders or finances',
    ],
    deliverables: [
      'REST API design and development',
      'Integrations with payment, messaging, email and accounting platforms',
      'Webhooks and event-driven data sync',
      'Middleware that connects legacy and modern systems',
      'Integration documentation and monitoring',
    ],
    capabilities: ['REST APIs', 'Webhooks', 'Data synchronisation', 'Payment gateway integration', 'Messaging & email services', 'Authentication (OAuth, API keys)'],
    useCases: [
      'Sending website enquiries straight into a CRM',
      'Connecting a payment gateway to an order or fee system',
      'Triggering customer notifications from business events',
      'Synchronising inventory between a store and accounting software',
    ],
    industries: ['real-estate', 'business', 'ecommerce', 'startups'],
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    icon: 'PenTool',
    featured: false,
    short: 'Research-led interface design that makes software clear, usable and consistent.',
    overview:
      'Software only creates value when people actually use it. Our design process starts with how your users think and work, then turns that into clear flows, consistent interfaces and prototypes you can test before development begins.',
    problems: [
      'Users who find existing software confusing or slow to use',
      'Low adoption of tools the business has invested in',
      'Inconsistent screens built up over years of changes',
    ],
    deliverables: [
      'User flows and information architecture',
      'Wireframes and interactive prototypes',
      'High-fidelity interface design',
      'Reusable design systems and component libraries',
      'Design hand-off ready for development',
    ],
    capabilities: ['User research', 'Information architecture', 'Wireframing', 'Prototyping', 'Visual design', 'Design systems'],
    useCases: [
      'Redesigning an internal tool to improve adoption',
      'Designing the first version of a product before development',
      'Creating a design system for a growing product suite',
    ],
    industries: ['business', 'education', 'startups', 'ecommerce', 'real-estate'],
  },
  {
    slug: 'data-analytics',
    title: 'Data Analytics & Business Intelligence',
    homeTitle: 'Data Analytics & BI',
    icon: 'ChartColumnBig',
    featured: true,
    short: 'Transform business data into meaningful dashboards, reports and actionable insights.',
    overview:
      'Your business already generates valuable data in sales, operations and finance. We bring it together, clean it up and present it in a way that helps decision-makers see what is working and what needs attention.',
    problems: [
      'Data spread across systems and spreadsheets',
      'Decisions made on instinct because reports arrive too late',
      'Hours spent preparing the same reports manually',
    ],
    deliverables: [
      'Data consolidation from multiple sources',
      'Key metric definitions agreed with your team',
      'Interactive reports and visualisations',
      'Automated, scheduled reporting',
      'Data quality checks',
    ],
    capabilities: ['Data modelling', 'ETL & data pipelines', 'SQL analytics', 'Visualisation', 'Scheduled reporting', 'Self-service reporting'],
    useCases: [
      'Sales and conversion reporting across teams',
      'Enrolment and fee collection analysis for institutes',
      'Product, category and inventory performance for retailers',
    ],
    industries: ['real-estate', 'education', 'business', 'ecommerce'],
  },
  {
    slug: 'dashboard-development',
    title: 'Dashboard & Reporting Solutions',
    icon: 'LayoutDashboard',
    featured: false,
    short: 'Real-time dashboards that give teams and leadership one clear view of the business.',
    overview:
      'A good dashboard answers the questions leadership asks every day — at a glance. We design and build role-specific dashboards that pull live data from your systems and present it clearly for managers and teams.',
    problems: [
      'No single place to see how the business is performing',
      'Managers waiting on teams to send updates',
      'Reports that are accurate but hard to read',
    ],
    deliverables: [
      'Executive and team-level dashboards',
      'Live data connections to your systems',
      'Filters, drill-downs and exports',
      'Role-based visibility',
      'Embedded dashboards inside your existing applications',
    ],
    capabilities: ['Dashboard design', 'Charting & visualisation', 'Live data connections', 'Role-based views', 'Export & sharing', 'Embedded analytics'],
    useCases: [
      'A management dashboard for daily sales and pipeline review',
      'An operations dashboard for tracking orders or service tickets',
      'A centre-level dashboard for multi-branch institutes',
    ],
    industries: ['real-estate', 'education', 'business', 'ecommerce', 'startups'],
  },
]

export const featuredServices = services.filter((s) => s.featured)
export const getService = (slug) => services.find((s) => s.slug === slug)
