import LegalPage from '../components/ui/LegalPage'
import { useSEO } from '../hooks/useSEO'
import { site } from '../data/site'

const sections = [
  { heading: 'Who we are', body: [`This Privacy Policy explains how ${site.legalName} ("Nexus Tech", "we", "us") collects, uses and protects personal information when you visit this website or contact us.`] },
  {
    heading: 'Information we collect',
    body: ['We collect information you choose to provide, and limited technical information when you use the website.'],
    list: [
      'Contact details you submit through our forms, such as your name, company, email address and phone number.',
      'Details about your project, enquiry or job application, including any resume you upload.',
      'Technical data such as browser type, device and pages visited, if analytics are enabled.',
    ],
  },
  {
    heading: 'How we use information',
    body: ['We use personal information only for legitimate business purposes, including:'],
    list: ['Responding to enquiries and demo requests.', 'Evaluating job applications.', 'Improving our website and services.', 'Meeting legal and regulatory obligations.'],
  },
  { heading: 'Cookies and analytics', body: ['If analytics tools (such as Google Analytics or Meta Pixel) are enabled, they may use cookies to understand how visitors use the website. Where required by law, we will ask for your consent before setting non-essential cookies.'] },
  { heading: 'Sharing information', body: ['We do not sell personal information. We may share it with service providers who help us operate the website and our business (for example, hosting, email or CRM providers), under appropriate confidentiality obligations, or where required by law.'] },
  { heading: 'Data retention', body: ['We keep personal information only for as long as necessary for the purposes described in this policy, or as required by law.'] },
  { heading: 'Your rights', body: ['Depending on where you live, you may have rights to access, correct, delete or restrict the use of your personal information. To make a request, contact us using the details below.'] },
  { heading: 'Security', body: ['We use reasonable technical and organisational measures to protect personal information. No method of transmission over the internet is completely secure.'] },
  { heading: 'Contact', body: [`For questions about this policy, contact us at ${site.contact.email}.`] },
]

export default function PrivacyPolicy() {
  useSEO({ title: 'Privacy Policy', description: 'How Nexus Tech collects, uses and protects personal information.', path: '/privacy-policy' })
  return <LegalPage title="Privacy Policy" intro="How we collect, use and protect your information." updated="To be confirmed before launch" sections={sections} />
}
