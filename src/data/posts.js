/**
 * Blog / Insights content.
 *
 * These entries are EDITORIAL DRAFTS written as starting points. They are
 * shown with a "Draft" label until `status` is changed to 'published' and
 * a `publishedAt` date is added. The shape mirrors a typical headless-CMS
 * article so it can be swapped for API data later.
 */
export const postCategories = ['Technology', 'Software Development', 'CRM & Business Management', 'Automation', 'Digital Transformation', 'Industry Insights']

export const posts = [
  {
    slug: 'custom-software-vs-off-the-shelf',
    title: 'Custom Software or Off-the-Shelf? A Practical Way to Decide',
    category: 'Software Development',
    status: 'draft',
    publishedAt: null,
    readTime: '5 min read',
    excerpt: 'Ready-made tools are quick to start with. Custom software fits better as you grow. Here is a simple framework for choosing.',
    body: [
      { heading: 'Start with the process, not the product', text: 'Before comparing tools, write down how the work actually happens today: who does what, in which order and with which information. Many software decisions go wrong because the process was never made explicit.' },
      { heading: 'When off-the-shelf makes sense', text: 'If your process is close to industry standard — basic accounting, email, simple project tracking — a well-established product is usually faster and cheaper. Configuration beats custom code when the fit is already good.' },
      { heading: 'When custom software pays off', text: 'Custom software earns its place when your process is a competitive advantage, when you are stitching several tools together with spreadsheets, or when licence costs scale faster than the value you receive.' },
      { heading: 'A hybrid is often best', text: 'Most businesses end up with a mix: proven tools for standard tasks, and custom software or integrations for the work that makes them different.' },
    ],
  },
  {
    slug: 'signs-your-business-needs-a-crm',
    title: 'Five Signs Your Business Has Outgrown Spreadsheets for Sales',
    category: 'CRM & Business Management',
    status: 'draft',
    publishedAt: null,
    readTime: '4 min read',
    excerpt: 'Spreadsheets are a great start. These are the signals that it is time to move your leads and customers into a CRM.',
    body: [
      { heading: 'Leads live in too many places', text: 'If enquiries sit across inboxes, phones, messaging apps and sheets, some will inevitably slip through. A CRM gives every lead one home.' },
      { heading: 'Follow-ups depend on memory', text: 'When follow-up timing relies on individual salespeople remembering, consistency suffers — especially as the team grows.' },
      { heading: 'Managers cannot see the pipeline', text: 'If preparing a pipeline update takes hours, leadership is always looking at yesterday’s picture.' },
      { heading: 'Customer history walks out the door', text: 'When a team member leaves, their conversations and context should stay with the business.' },
    ],
  },
  {
    slug: 'automation-starts-small',
    title: 'Business Automation Starts Small: Where to Begin',
    category: 'Automation',
    status: 'draft',
    publishedAt: null,
    readTime: '4 min read',
    excerpt: 'You do not need a large transformation project to benefit from automation. Start with one repetitive task.',
    body: [
      { heading: 'Look for repetition', text: 'The best first candidates are tasks that happen often, follow clear rules and involve copying information from one place to another.' },
      { heading: 'Measure the manual effort first', text: 'Note how long the task takes today and how often errors happen. This makes it easy to judge whether automation is worthwhile.' },
      { heading: 'Automate, then monitor', text: 'Good automation is visible. Alerts and simple status views make sure someone knows when an automated step needs attention.' },
    ],
  },
  {
    slug: 'real-estate-lead-follow-up',
    title: 'Why Follow-Up Discipline Matters in Real Estate Sales',
    category: 'Industry Insights',
    status: 'draft',
    publishedAt: null,
    readTime: '5 min read',
    excerpt: 'Property purchases involve several conversations and visits. Structured follow-up is what keeps buyers moving forward.',
    body: [
      { heading: 'A long decision cycle', text: 'Buyers compare projects, discuss with family and visit sites before deciding. Each step is an opportunity — or a point where interest fades.' },
      { heading: 'Make the next step explicit', text: 'Every conversation should end with a defined next action: a call, a site visit or sharing specific information.' },
      { heading: 'Give managers a clear view', text: 'When follow-ups and site visits are recorded in one system, managers can support their teams instead of chasing updates.' },
    ],
  },
  {
    slug: 'planning-a-digital-transformation',
    title: 'Digital Transformation for Growing Businesses, Without the Jargon',
    category: 'Digital Transformation',
    status: 'draft',
    publishedAt: null,
    readTime: '6 min read',
    excerpt: 'Digital transformation is not a single project. It is a series of practical improvements to how your business works.',
    body: [
      { heading: 'Define the outcome', text: 'Start with the business result you want — faster response times, fewer errors, better visibility — rather than the technology.' },
      { heading: 'Map what exists today', text: 'List your current tools, data and processes. The gaps and overlaps quickly show where to focus.' },
      { heading: 'Sequence the work', text: 'Deliver improvements in small, valuable steps. Each step should be useful on its own and build towards the larger goal.' },
    ],
  },
  {
    slug: 'choosing-a-modern-web-stack',
    title: 'What Business Owners Should Know About a Modern Web Stack',
    category: 'Technology',
    status: 'draft',
    publishedAt: null,
    readTime: '5 min read',
    excerpt: 'You do not need to be technical to ask the right questions about how your website or application is built.',
    body: [
      { heading: 'Maintainability matters most', text: 'Ask whether the technology is widely used and well supported. That determines how easy it will be to maintain and extend.' },
      { heading: 'Separate the front-end and back-end', text: 'A clean separation lets your website, mobile app and CRM share the same data and services over time.' },
      { heading: 'Plan for integrations', text: 'Your website will eventually need to talk to other systems — a CRM, payments, analytics. Make sure it is built with that in mind.' },
    ],
  },
]

export const getPost = (slug) => posts.find((p) => p.slug === slug)
