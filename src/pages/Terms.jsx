import LegalPage from '../components/ui/LegalPage'
import { useSEO } from '../hooks/useSEO'
import { site } from '../data/site'

const sections = [
  { heading: 'Acceptance of terms', body: [`By accessing or using this website, you agree to these Terms & Conditions. If you do not agree, please do not use the website. The website is operated by ${site.legalName}.`] },
  { heading: 'Use of the website', body: ['You agree to use the website only for lawful purposes and in a way that does not infringe the rights of others or restrict their use of the website.'] },
  { heading: 'Information on this website', body: ['Content on this website is provided for general information about NexEdge Systems and its services and products. It does not constitute a binding offer. Product mockups and concept demonstrations are illustrative and are labelled as such.'] },
  { heading: 'Intellectual property', body: ['Unless otherwise stated, the NexEdge Systems name, logo, website design, text and graphics are the property of NexEdge Systems. You may not reproduce them without prior written permission.'] },
  { heading: 'Services and engagements', body: ['Any software development, product licence or other engagement is governed by a separate written agreement between NexEdge Systems and the client. These terms do not create such an agreement.'] },
  { heading: 'Third-party links', body: ['The website may contain links to third-party websites. We are not responsible for the content or practices of those websites.'] },
  { heading: 'Limitation of liability', body: ['To the extent permitted by law, NexEdge Systems is not liable for any indirect or consequential loss arising from use of this website.'] },
  { heading: 'Changes to these terms', body: ['We may update these terms from time to time. The latest version will always be available on this page.'] },
  { heading: 'Governing law', body: ['These terms are governed by the laws of the jurisdiction in which NexEdge Systems is registered. [To be confirmed]'] },
  { heading: 'Contact', body: [`Questions about these terms can be sent to ${site.contact.email}.`] },
]

export default function Terms() {
  useSEO({ title: 'Terms & Conditions', description: 'Terms and conditions for using the NexEdge Systems website.', path: '/terms' })
  return <LegalPage title="Terms & Conditions" intro="The terms that apply when you use this website." updated="To be confirmed before launch" sections={sections} />
}
