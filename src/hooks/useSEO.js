import { useEffect } from 'react'
import { site } from '../data/site'

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/**
 * Per-page SEO: title, description, canonical URL, Open Graph and Twitter tags.
 * For best indexing of a client-rendered SPA, consider pre-rendering
 * (e.g. vite-plugin-prerender) when deploying — see README.
 */
export function useSEO({ title, fullTitle: exactTitle, description = site.description, path, image = '/images/og-image.png', type = 'website', noindex = false }) {
  useEffect(() => {
    const fullTitle = exactTitle ?? (title ? `${title} | ${site.name}` : `${site.name} — We Build What's Next`)
    const url = `${site.url}${path ?? window.location.pathname}`
    const imageUrl = image.startsWith('http') ? image : `${site.url}${image}`

    document.title = fullTitle
    setMeta('name', 'description', description)
    setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow')
    setLink('canonical', url)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:image', imageUrl)
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', imageUrl)
  }, [title, exactTitle, description, path, image, type, noindex])
}
