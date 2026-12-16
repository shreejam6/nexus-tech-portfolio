/**
 * Build-time pre-render for search engines. Runs automatically after `vite build`.
 *
 * For the home page and every service page it writes an HTML file with:
 *  - the page's own <title>, meta description, canonical URL and social tags
 *  - schema.org structured data (business, service, breadcrumb, FAQ)
 *  - the page's main text as plain HTML inside #root
 * so crawlers see real content without running JavaScript. When the app
 * loads, React replaces the #root content with the full interactive page.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { site } from '../src/data/site.js'
import { homeSeo, servicePages } from '../src/data/seo.js'
import { industries } from '../src/data/industries.js'
import { organizationSchema, projectVideoSchemas, servicePageSchema } from '../src/lib/schema.js'
import { projects } from '../src/data/projects.js'

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const template = readFileSync(join(dist, 'index.html'), 'utf8')

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const json = (data) => JSON.stringify(data).replace(/</g, '\\u003c')
const ul = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`

function setTag(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`prerender: tag not found ${pattern}`)
  return html.replace(pattern, replacement)
}

function renderPage({ path, title, description, schema, body }) {
  const url = `${site.url}${path}`
  let html = template
  html = setTag(html, /<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
  html = setTag(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(description)}" />`)
  html = setTag(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`)
  html = setTag(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(title)}" />`)
  html = setTag(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(description)}" />`)
  html = setTag(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`)
  html = setTag(html, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(title)}" />`)
  html = setTag(html, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(description)}" />`)
  html = setTag(
    html,
    /<script type="application\/ld\+json" id="structured-data">[\s\S]*?<\/script>/,
    `<script type="application/ld+json" id="structured-data">${json(schema)}</script>`,
  )
  html = setTag(html, /<div id="root"><\/div>/, `<div id="root"><div class="container-x pt-32 pb-20 text-slate-300">${body}</div></div>`)

  if (path === '/') return writeFileSync(join(dist, 'index.html'), html)
  // services/<slug>.html is served at /services/<slug> by Vercel (cleanUrls);
  // services/<slug>/index.html covers Apache/cPanel and other static hosts.
  const base = join(dist, path.slice(1))
  mkdirSync(dirname(base), { recursive: true })
  writeFileSync(`${base}.html`, html)
  mkdirSync(base, { recursive: true })
  writeFileSync(join(base, 'index.html'), html)
}

const contactHtml = () =>
  `<h2>Contact NexEdge Systems</h2>` +
  `<p>Pune, Maharashtra · <a href="mailto:${site.contact.email}">${site.contact.email}</a></p>` +
  ul(site.contact.phones.map((p) => `${esc(p.name)}: <a href="tel:${p.href}">${esc(p.display)}</a>`))

const serviceLinks = (pages) => ul(pages.map((p) => `<a href="${p.path}">${esc(p.name)}</a> — ${esc(p.summary)}`))

// Home page
renderPage({
  path: '/',
  title: homeSeo.title,
  description: homeSeo.description,
  schema: [organizationSchema(), ...projectVideoSchemas()],
  body:
    `<h1>NexEdge Systems — Software, Website &amp; App Development in Pune</h1>` +
    `<p>${esc(homeSeo.description)}</p>` +
    `<p>${esc(site.message)}</p>` +
    `<h2>Our services</h2>${serviceLinks(servicePages)}` +
    `<h2>Industries we serve</h2>${ul(industries.map((i) => esc(i.title)))}` +
    `<h2>Recent projects</h2>${ul(projects.filter((p) => p.video).map((p) => `<strong>${esc(p.title)}</strong> — ${esc(p.summary)}`))}` +
    contactHtml(),
})

// Service pages
for (const page of servicePages) {
  const others = servicePages.filter((p) => p.slug !== page.slug)
  const inds = (page.industries ?? []).map((s) => industries.find((i) => i.slug === s)?.title).filter(Boolean)
  renderPage({
    path: page.path,
    title: `${page.seoTitle} | ${site.name}`,
    description: page.description,
    schema: servicePageSchema(page),
    body:
      `<nav aria-label="Breadcrumb"><a href="/">Home</a> › <a href="/#services">Services</a> › ${esc(page.name)}</nav>` +
      `<h1>${esc(page.h1)}</h1>` +
      `<p>${esc(page.summary)}</p>` +
      (page.overview ? `<p>${esc(page.overview)}</p>` : '') +
      (page.problems?.length ? `<h2>Problems we solve</h2>${ul(page.problems.map(esc))}` : '') +
      `<h2>Our ${esc(page.shortName)} services</h2>${ul(page.deliverables.map(esc))}` +
      (page.capabilities?.length ? `<h2>Technologies &amp; capabilities</h2>${ul(page.capabilities.map(esc))}` : '') +
      (page.useCases?.length ? `<h2>Typical projects</h2>${ul(page.useCases.map(esc))}` : '') +
      (inds.length ? `<h2>Industries we build for</h2>${ul(inds.map(esc))}` : '') +
      `<h2>Frequently asked questions</h2>` +
      page.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('') +
      `<p><a href="/?service=${page.slug}#contact">Discuss your ${esc(page.shortName.toLowerCase())} project</a></p>` +
      contactHtml() +
      `<h2>Other services</h2>${serviceLinks(others)}`,
  })
}

console.log(`prerender: home + ${servicePages.length} service pages written to dist/`)
