/**
 * Generates public/sitemap.xml and public/robots.txt for the site's real URLs. Runs automatically before `npm run build`.
 * Set SITE_URL to override the domain in src/data/site.js.
 */
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { site } from '../src/data/site.js'
import { servicePages } from '../src/data/seo.js'

const base = (process.env.SITE_URL || site.url).replace(/\/$/, '')
const today = new Date().toISOString().slice(0, 10)

// Home (all sections), one landing page per service, and the legal pages.
const routes = [
  ['/', '1.0'],
  ...servicePages.map((p) => [p.path, '0.8']),
  ['/privacy-policy', '0.2'],
  ['/terms', '0.2'],
]

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(([path, priority]) => `  <url><loc>${base}${path}</loc><lastmod>${today}</lastmod><priority>${priority}</priority></url>`).join('\n')}
</urlset>
`
const pub = (f) => fileURLToPath(new URL(`../public/${f}`, import.meta.url))
writeFileSync(pub('sitemap.xml'), xml)
writeFileSync(pub('robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`)
console.log(`sitemap.xml: ${routes.length} URLs for ${base}`)
