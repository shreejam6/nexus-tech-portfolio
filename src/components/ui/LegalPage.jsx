import PageHero from './PageHero'
import Section from './Section'

/** Shared layout for legal documents with a section index. */
export default function LegalPage({ title, intro, updated, sections }) {
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return (
    <>
      <PageHero eyebrow="Legal" title={title} description={intro} breadcrumbs={[{ label: title }]} />
      <Section className="pt-12! sm:pt-16!">
        <div className="mb-10 rounded-lg border border-amber-300/25 bg-amber-400/[0.08] p-4 text-sm text-amber-100" role="note">
          <strong className="font-semibold">Template notice:</strong> this document is a general template provided as a starting point. It must be
          reviewed and adapted by a qualified legal professional for your jurisdiction before the website goes live.
        </div>
        <div className="grid gap-12 lg:grid-cols-[240px_1fr] lg:gap-16">
          <nav aria-label="On this page" className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
            <p className="eyebrow text-slate-500">On this page</p>
            <ul className="mt-4 space-y-2.5 border-l border-white/10">
              {sections.map((s) => (
                <li key={s.heading}><a href={`#${slug(s.heading)}`} className="-ml-px block border-l border-transparent pl-4 text-sm text-slate-400 hover:border-sky hover:text-white">{s.heading}</a></li>
              ))}
            </ul>
          </nav>
          <article className="max-w-3xl">
            <p className="text-sm text-slate-500">Last updated: {updated}</p>
            {sections.map((s) => (
              <section key={s.heading} id={slug(s.heading)} className="mt-10">
                <h2 className="text-xl font-bold text-white">{s.heading}</h2>
                {s.body.map((p) => <p key={p.slice(0, 32)} className="mt-4 leading-relaxed text-slate-300">{p}</p>)}
                {s.list && <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
              </section>
            ))}
          </article>
        </div>
      </Section>
    </>
  )
}
