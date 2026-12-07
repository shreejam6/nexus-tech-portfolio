import { Link, useLocation } from 'react-router-dom'
import { scrollToElement } from '../lib/scroll'

/**
 * Router link that understands in-page section anchors ("/#services").
 * Clicking the anchor you are already on re-scrolls smoothly instead of doing nothing.
 */
export default function AnchorLink({ to, onClick, ...props }) {
  const { pathname, hash } = useLocation()
  const handle = (e) => {
    onClick?.(e)
    const [path, frag] = String(to).split('#')
    if (frag) window.dispatchEvent(new CustomEvent('nexus:anchor', { detail: frag }))
    const targetPath = (path.split('?')[0] || '/')
    if (frag && targetPath === pathname && hash === `#${frag}` && !path.includes('?')) {
      e.preventDefault()
      scrollToElement(document.getElementById(frag))
    }
  }
  return <Link to={to} onClick={handle} {...props} />
}
