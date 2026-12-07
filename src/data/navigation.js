/** Single-page navigation: every item points at a section anchor on the homepage. */
export const mainNav = [
  { label: 'Home', id: 'top' },
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services', menu: 'services' },
  { label: 'Solutions', id: 'solutions', menu: 'solutions' },
  { label: 'Products', id: 'products', menu: 'products' },
  { label: 'Portfolio', id: 'portfolio' },
  { label: 'Contact', id: 'contact' },
]

export const secondaryNav = [
  { label: 'Careers', id: 'careers' },
  { label: 'Insights', id: 'insights' },
]

export const legalNav = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms' },
]

/** Options shared by enquiry forms (kept here so a CRM can map them later). */
export const enquiryOptions = {
  industries: ['Real Estate', 'Education & Coaching', 'Business & Enterprises', 'E-commerce & Retail', 'Startups', 'Other'],
  budgets: ['Not sure yet', 'Under 5,000 USD', '5,000 – 15,000 USD', '15,000 – 50,000 USD', '50,000 USD +'],
}
