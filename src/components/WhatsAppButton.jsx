import { WhatsAppIcon } from './icons/SocialIcons'
import { whatsappLink } from '../config'

/** Floating WhatsApp enquiry button — only rendered when a number is configured. */
export default function WhatsAppButton() {
  const href = whatsappLink()
  if (!href) return null
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with NexEdge Systems on WhatsApp"
      className="fixed right-5 bottom-5 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 transition-transform hover:scale-105"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  )
}
