/**
 * Portfolio entries.
 *
 * `type` must honestly describe each entry:
 *   - 'client'   Completed client project (only add with the client’s permission)
 *   - 'internal' Built by NexEdge Systems for its own use or as its own product
 *   - 'concept'  Concept demonstration showing how we would approach a problem
 *
 * `results` must only contain verified outcomes. Leave it empty otherwise.
 * `visual` selects an illustrative preview (see components/visuals/ProjectVisual.jsx).
 * `video` (optional) is a real demo recording: { src, webm?, poster, duration, uploaded }. Entries
 * with a video are shown as featured work at the top of the portfolio.
 */
export const projectTypes = {
  client: { label: 'Client project', description: 'Completed for a client.' },
  internal: { label: 'Internal product', description: 'Built by NexEdge Systems.' },
  concept: { label: 'Concept demonstration', description: 'Illustrates our approach — not a client engagement.' },
}

export const projectCategories = ['CRM Development', 'Custom Software', 'Website Development', 'Business Automation', 'Analytics & Dashboards', 'Brand & Company Profile']

export const projects = [
  {
    slug: 'ghanatva-legtech-company-profile',
    title: 'Ghanatva LegTech — Company Profile',
    type: 'client',
    category: 'Brand & Company Profile',
    industry: 'Legal Services',
    visual: 'website',
    video: { src: '/work/ghanatva-legtech-demo.mp4', poster: '/work/ghanatva-legtech-poster.jpg', duration: '1:05', uploaded: '2026-12-08' },
    summary: 'An animated digital company profile for Ghanatva LegTech Pvt. Ltd., a Pune legal firm serving banks, financial institutions, corporates and real estate.',
    overview:
      'Ghanatva LegTech provides corporate, banking and regulatory legal services. We created a premium, animated company profile that introduces the firm, its practice areas and its leadership in about a minute.',
    challenge:
      'The firm’s work spans banking and recovery, litigation, property due diligence and insolvency. Explaining that breadth clearly and credibly to banks, NBFCs and corporate clients in a short format is the challenge.',
    solution:
      'A refined dark-green and gold visual identity with a structured story: who the firm serves, its core, compliance and specialised services, legal support across the loan lifecycle, why clients choose them, leadership, key associations and contact details.',
    technologies: ['Brand design', 'Motion design', 'Typography & layout'],
    results: [],
  },
  {
    slug: 'nexcrm-real-estate-crm',
    title: 'NEXCRM — Real Estate CRM',
    type: 'internal',
    category: 'CRM Development',
    industry: 'Real Estate',
    visual: 'crm',
    video: { src: '/work/nexcrm-demo.mp4', webm: '/work/nexcrm-demo.webm', poster: '/work/nexcrm-poster.jpg', duration: '2:50', uploaded: '2026-12-08' },
    summary: 'Our own CRM product for real estate businesses, covering leads, customers, properties, pipelines, follow-ups and site visits.',
    overview:
      'NEXCRM is NexEdge Systems’ first software product: a CRM built specifically for real estate sales teams, bringing leads, customers, properties and the sales pipeline into one platform.',
    challenge:
      'Real estate teams commonly manage enquiries, follow-ups and site visits across spreadsheets, notebooks and personal phones. That makes it hard to respond quickly, follow up consistently and give management an accurate picture of the pipeline.',
    solution:
      'One platform with a client master that checks the mobile number for existing clients before a new enquiry is recorded; an enquiry manager where every enquiry gets its own code; a lead workflow from pre-sales to team leader to sales; follow-ups and site visits; a Client 360 view with enquiries, bookings, leases and history; builders, projects, inventory, bookings and commissions; rental management with leases, rent collection and owner payouts; and a live business overview. Each company works in its own secure workspace.',
    technologies: ['React', 'Node.js', 'REST APIs', 'Relational database'],
    results: [],
    link: '/products/nexcrm',
  },
  {
    slug: 'oam-billing-software',
    title: 'OAM Billing Software',
    type: 'client',
    category: 'Custom Software',
    industry: 'Printing & Publishing',
    visual: 'automation',
    video: { src: '/work/oam-billing-demo.mp4', poster: '/work/oam-billing-poster.jpg', duration: '1:41', uploaded: '2026-12-08' },
    summary: 'Billing software for OAM Enterprises, a print shop in Pune: delivery challans, GST invoices, payments, inventory and monthly profit in one workspace.',
    overview:
      'Billing software built for OAM Enterprises, a print shop in Pune. It follows how a print desk works: from the moment printed books leave the store, to the GST invoice, to the payment arriving. The demo video uses sample names and figures.',
    challenge:
      'A busy print shop handles many small dispatches, each with its own pages, colour and per-page rates. Recording deliveries, raising GST invoices, following up part payments and knowing the month’s profit by hand is slow and easy to get wrong.',
    solution:
      'A dashboard of billing activity and pending collections; a job and product catalogue that stores each book’s pages, colour and per-page rates once; delivery challans that fill in rates automatically; one-click conversion of a challan into a print-ready GST invoice with CGST/SGST or IGST and the amount in words; payment recording against each invoice; plus inventory, expenses and monthly profit.',
    technologies: ['Web application', 'GST invoicing', 'PDF invoices', 'Dashboard & reports'],
    results: [],
  },
  {
    slug: 'yes-academy-tl-dashboard',
    title: 'YES Academy — Team Leader Dashboard',
    type: 'client',
    category: 'Analytics & Dashboards',
    industry: 'Education & Coaching',
    visual: 'education',
    video: { src: '/work/yes-academy-dashboard-demo.mp4', poster: '/work/yes-academy-dashboard-poster.jpg', duration: '0:28', uploaded: '2026-12-09' },
    summary: 'A team leader dashboard for YES Academy that brings counsellor calls, follow-ups, lead allocation and Excel reports into one live view.',
    overview:
      'A dashboard built for YES Academy’s team leaders to run their counselling team from one screen: who is calling, which leads need attention and how the team is performing. The demo video uses sample names and figures.',
    challenge:
      'Counselling teams work from many spreadsheets and calls at once. Without one view, it is hard for a team leader to see live activity, spot overdue callbacks, share out new leads fairly and prepare performance reports.',
    solution:
      'An executive overview with a live pulse of calls, active hours and active counsellors, dialled numbers, enrolments and conversion, and a team leaderboard; counsellor cards and profiles with allotted leads, performance and activity; an activity tracker with today’s calls and active time; a Needs Attention view with pending, overdue and due-today follow-ups; custom Excel reports by counsellor and section; lead allocation from pasted Excel rows or an uploaded workbook with a preview before assigning; and light and dark modes.',
    technologies: ['Web dashboard', 'Excel import & export', 'Live activity tracking', 'Reports'],
    results: [],
  },
  {
    slug: 'house-of-mandala-art-website',
    title: 'House of Mandala Art — E-commerce Website',
    type: 'client',
    category: 'Website Development',
    industry: 'Handicrafts & Art',
    visual: 'website',
    video: { src: '/work/house-of-mandala-art-demo.mp4', poster: '/work/house-of-mandala-art-poster.jpg', duration: '1:41', uploaded: '2026-12-10' },
    summary: 'An online store and booking website for House of Mandala Art: handcrafted mandala and Lippan décor, workshops and art therapy sessions.',
    overview:
      'House of Mandala Art makes hand-drawn mandala and Lippan pieces for the home and runs workshops and art therapy sessions. We built a warm, handcrafted-feeling website where visitors can shop the collection, explore experiences and book a session.',
    challenge:
      'The brand sells products, workshops, art therapy and corporate gifting at the same time. The site has to present all of that clearly, let people buy or ask for custom pieces easily, and keep the personal, handmade character of the founder’s work.',
    solution:
      'A shop with categories (Lippan & wall art, coasters, cushions, mousepads, tote bags, key holders), search, filters and sorting; product pages with a gallery, add to bag and “Ask a question on WhatsApp”; signature pieces and a founder story; Experiences covering workshops, art therapy and pop-ups; an art therapy page with one-on-one, group and personalised sessions; corporate and bulk gifting enquiries; and a WhatsApp button on every page.',
    technologies: ['E-commerce website', 'Product catalogue', 'Session booking', 'WhatsApp integration'],
    results: [],
  },
  {
    slug: 'dialed-by-kush-website',
    title: 'DialedByKush — Watch Customiser Store',
    type: 'client',
    category: 'Website Development',
    industry: 'Fashion & Accessories',
    visual: 'website',
    video: { src: '/work/dialed-by-kush-demo.mp4', poster: '/work/dialed-by-kush-poster.jpg', duration: '2:04', uploaded: '2026-12-17' },
    summary: 'An online store for DialedByKush, where classic Casio and HMT watches get hand-painted dials in small numbered editions, with a live “Design your own” watch builder.',
    overview:
      'DialedByKush repaints the dials of classic Casio and HMT watches by hand and sells each design as a small numbered run. We built a bright, playful store that shows the current drops, explains how the editions work and lets customers design their own watch.',
    challenge:
      'Every design is a limited run of five to fifty pieces, and some are made to order. The site has to show what is still available, explain the edition sizes simply, let customers build a custom watch with a clear price, and keep the hand-made, personal feel of the artist’s work.',
    solution:
      'A home page with the current drops and how many of each edition are left; made-to-order evergreen designs; a “Design your own” builder with a live preview where customers pick a case, a dial colour and an artwork (or upload their own image) and see the price update; product pages with the story behind each design, edition progress and specs; and The Studio and My story pages about the painting process and the artist.',
    technologies: ['E-commerce website', 'Product configurator', 'Live preview', 'Limited-edition stock'],
    results: [],
  },
  {
    slug: 'clinic-booking-website',
    title: 'Clinic Booking Website & Dashboard',
    type: 'concept',
    category: 'Website Development',
    industry: 'Healthcare & Clinics',
    visual: 'website',
    video: { src: '/work/clinic-booking-demo.mp4', poster: '/work/clinic-booking-poster.jpg', duration: '0:37', uploaded: '2026-12-23' },
    summary: 'A demo website for clinics where patients book online in about a minute, and the clinic confirms with one click from its own dashboard.',
    overview:
      'A concept demo showing how a clinic can take appointments online, day or night. Patients choose a doctor, pick a day and time, add their details and confirm. The booking appears on the clinic’s dashboard by itself, the team confirms or declines it with one click, and the patient gets an email with the date, time and doctor. The clinic, patients and figures in the video are made up.',
    challenge:
      'Clinics often take appointments by phone during working hours. Calls get missed, slots are double-booked and nobody has one clear view of the day across all the doctors.',
    solution:
      'A clinic website with step-by-step booking, and a dashboard with new bookings as they arrive, one-click confirm or decline (a declined slot opens up again), a calendar for all doctors, each patient’s visits together with search by name, mobile or email, and analytics for revenue, visits and the busiest times.',
    technologies: ['Clinic website', 'Online booking', 'Admin dashboard', 'Email confirmations', 'Analytics'],
    results: [],
  },
  {
    slug: 'nexedge-systems-corporate-website',
    title: 'NexEdge Systems Corporate Website',
    type: 'internal',
    category: 'Website Development',
    industry: 'Technology',
    visual: 'website',
    summary: 'This website: a fast, SEO-ready React platform with data-driven pages for services, industries, products and insights.',
    overview:
      'The NexEdge Systems website is built as a content platform rather than a static brochure — every service, industry, product and portfolio entry is rendered from structured data, ready to move into a CMS.',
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
