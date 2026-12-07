# Nexus Tech — Corporate Website

**We Build What's Next.** The corporate website for Nexus Tech, built with React, Vite, Tailwind CSS v4, React Router, Framer Motion and Lucide.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # regenerates sitemap.xml + robots.txt, then builds to dist/
npm run preview    # serve the production build locally
npm run lint
```

## Project structure

```
public/            favicon/, logo/, images/ (OG image), robots.txt, sitemap.xml, _redirects
scripts/           generate-sitemap.mjs (runs automatically before build)
src/
  components/      Navbar, Footer, Button, SectionHeading, ServiceCard, IndustryCard,
                   ProductCard, ProjectCard, ContactForm, ApplicationForm, ProcessTimeline
                   AnchorLink (smooth in-page links)
    ui/            Section, Modal, Glow, FilterChips, Reveal, Badge, FormField, FormStatus, LegalPage…
    visuals/       NexusVisual (hero), CRMMockup (illustrative NEXCRM UI), ProjectVisual
    icons/         Icon registry (data references icons by name), brand SVG icons
  data/            site, services, industries, products, projects, posts, careers, navigation
  hooks/           useSEO (per-page meta/OG/canonical), useForm (validation state)
  lib/             leads (form submission layer), validation, analytics
  layouts/         MainLayout (nav, footer, scroll handling, error boundary, page analytics)
  sections/        The single page, top to bottom: Hero, About, Services, Solutions, Products,
                   WhyUs (+ Process), Work, Insights, Careers, Contact
  pages/           Home (assembles the sections), PrivacyPolicy, Terms, NotFound
  config.js        Reads VITE_* environment variables for integrations
```

All content lives in `src/data/*.js` as plain, serialisable objects. Adding a service, industry, product,
portfolio entry or article is a data change — navigation, footer, sections and menus update automatically.
This is also the seam where a headless CMS or API can replace the static files later.

## Page structure

The site is **one continuous page** on a single dark canvas — sections have no backgrounds or borders of
their own, so scrolling never shows a "slide" break. The menu scrolls to sections, and the navbar
highlights the section in view.

| Anchor | Section |
| --- | --- |
| `/#top` | Hero |
| `/#about` | About |
| `/#services`, `/#service-<slug>` | Services (deep link opens that service's detail panel) |
| `/#solutions`, `/#solution-<slug>` | Industries / Solutions (deep link selects that industry tab) |
| `/#products`, `/#nexcrm`, `/#nexcrm-features` | Products / NEXCRM |
| `/#why-us`, `/#process` | Why Nexus Tech, How we work |
| `/#portfolio` | Portfolio (case studies open in a dialog) |
| `/#insights` | Insights (articles open in a dialog) |
| `/#careers` | Careers (application form opens in a dialog) |
| `/#contact` | Contact |

Contact pre-fill: `/?service=<slug>#contact`, `/?industry=<name>#contact`, `/?enquiry=demo&product=nexcrm#contact`.

Separate URLs remain only for `/privacy-policy`, `/terms` and the custom 404. Old multi-page URLs
(`/about`, `/services/:slug`, `/solutions/:slug`, `/products/nexcrm`, `/portfolio/...`, `/blog/...`,
`/contact`, `/careers`) redirect to the matching section.

## Colour palette & motion

Palette tokens live in `src/styles/index.css` (`@theme`): Brand Blue `#1556DB` (`brand`), Electric Blue `#3983FF` (`sky`),
Innovation Green `#8BD64A` (`lime`), Deep Navy `#080E1C` (`ink`), Dark Surface `#0D1628` (`ink-2`), Elevated Surface
`#131F34` (`ink-3`), Border `#24324A` (`edge`). The `slate-*` scale is re-tuned to the palette's text colours
(primary `#F5F8FF`, secondary `#A6B3C8` = `slate-400`, muted `#75849D` = `slate-500`).

Layout uses shared card surfaces from `src/components/ui/styles.js` (`panel`, `subPanel`, `iconTile`…) so content is grouped consistently.

Motion lives in `src/components/fx/` and the `fx-*` classes in the stylesheet:
- `BackgroundFX` — drifting aurora light, a cursor-reactive "nexus" node network with scroll parallax, cursor spotlight
- `CursorFX` — precision dot + trailing ring (expands on links, hides over text fields), click pulse; mouse/trackpad only
- `ScrollProgress` — gradient reading-progress line
- `SmoothScroll` — Lenis inertia scrolling (wheel/trackpad); all programmatic scrolling goes through `src/lib/scroll.js`
- `Motion.jsx` — `SplitText` (word-by-word headlines), `Stagger`/`StaggerItem` (cascading cards), `ScrollHighlight`
  (words light up on scroll), `Tilt` (3D hover), `ClipReveal` (screen wipe-in)
- Process timeline line fills with scroll and lights each step
- Buttons: press ripple, light sweep, magnetic large CTAs · cards/tiles: cursor-following spotlight (`fx-spot`, `fx-tile`)
- Sliding active indicators (nav, services, solutions, tabs, filters), blur-in section reveals, hero headline mask reveal,
  3D mouse tilt + scroll parallax on the hero visual, capability marquee

Everything respects `prefers-reduced-motion`; touch devices keep the system cursor and get a lighter network.

## Integrations (all off until configured)

Copy `.env.example` to `.env`:

| Variable | Effect |
| --- | --- |
| `VITE_LEAD_ENDPOINT` | Contact, project and demo forms POST JSON here (see `src/lib/leads.js` → `toLeadPayload`). Point at your Express API / NEXCRM lead-capture endpoint or a form service. |
| `VITE_CAREERS_ENDPOINT` | Career applications POST `multipart/form-data` (with `resume` file). |
| `VITE_WHATSAPP_NUMBER` | Enables the floating WhatsApp button, the Contact page WhatsApp CTA and footer icon. |
| `VITE_GA_MEASUREMENT_ID` / `VITE_META_PIXEL_ID` | Loads GA4 / Meta Pixel; page views are tracked on route change, `generate_lead` on successful enquiries. Add cookie consent where required. |
| `SITE_URL` | Domain used in `sitemap.xml` / `robots.txt` (defaults to `src/data/site.js`). |

**Demo mode:** with no endpoint configured, forms still validate, but clearly tell the visitor that nothing was sent and
offer an "Open in email app" / "Copy details" fallback. No fake success messages are shown.

## Launch checklist (placeholders to replace)

- [ ] `src/data/site.js` — domain, legal name, email, phone, address, hours, LinkedIn/Instagram URLs
- [ ] `index.html` — canonical/OG URLs, JSON-LD, Google Search Console verification tag
- [ ] `public/images/og-image.svg` — export a 1200×630 **PNG** (most social networks do not render SVG previews) and update `useSEO` default + `index.html`
- [ ] `.env` — lead endpoint, careers endpoint, WhatsApp number, analytics IDs
- [ ] `src/data/navigation.js` — budget ranges/currency for the enquiry form
- [ ] NEXCRM screenshots — replace `CRMMockup` (labelled "Illustrative mockup · sample data") with real images in `public/images/products/`
- [ ] Portfolio — add real client projects (`type: 'client'`) only with permission; add `results` only when verified
- [ ] Blog — review drafts, set `status: 'published'` and `publishedAt` (drafts are `noindex` and excluded from the sitemap)
- [ ] Careers — add real roles to `openings` in `src/data/careers.js`
- [ ] Privacy Policy & Terms — have them reviewed by a legal professional and set the "last updated" date

## Deployment

This is a client-side SPA using clean URLs (`BrowserRouter`), so the host must rewrite unknown paths to `index.html`:
`public/_redirects` (Netlify) and `vercel.json` (Vercel) are included. For other hosts (Nginx/Apache/S3), configure the
equivalent fallback.

**SEO note:** page titles, descriptions, canonicals and OG tags are set per route at runtime. Google renders JavaScript,
but social-media link previews and some crawlers do not — for best results add pre-rendering at build time
(e.g. `vite-plugin-prerender` or `react-snap`) once the domain is final.

## Future backend

The frontend talks to the outside world only through `src/lib/leads.js` and `src/lib/analytics.js`. A Node.js/Express API
(with PostgreSQL/SQLite, authentication, email notifications and NEXCRM sync) can be built as a separate project and
connected by setting the endpoint variables — no component changes needed.
